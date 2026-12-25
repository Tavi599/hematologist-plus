import { point, row, text, type Guide } from '../types'

const guide: Guide = {
  id: 'vaccination',
  title: text('Вакцинація в гематології', 'Vaccination in haematology'),
  summary: text(
    'Коли щепити до й після хіміотерапії, анти-CD20 препаратів, видалення селезінки, трансплантації та CAR-T. Головне правило: інактивовані вакцини безпечні, але можуть не спрацювати; живі під час імуносупресії небезпечні.',
    'When to vaccinate around chemotherapy, anti-CD20 drugs, splenectomy, transplant and CAR-T. The main rule: inactivated vaccines are safe but may not work; live vaccines are dangerous during immunosuppression.',
  ),
  keywords: [
    'вакцинація',
    'вакцина',
    'щеплення',
    'пневмокок',
    'менінгокок',
    'гемофільна',
    'грип',
    'оперізувальний герпес',
    'спленектомія',
    'аспленія',
    'ритуксимаб',
    'трансплантація',
    'CAR-T',
    'vaccine',
    'immunisation',
    'splenectomy',
    'asplenia',
    'pneumococcal',
    'meningococcal',
    'zoster',
  ],
  sections: [
    {
      id: 'timing',
      title: text('Коли щепити', 'When to vaccinate'),
      table: {
        columns: [
          text('Ситуація', 'Situation'),
          text('Інактивовані вакцини', 'Inactivated vaccines'),
          text('Живі вакцини', 'Live vaccines'),
        ],
        rows: [
          row(
            ['cdc', 'greenbook'],
            ['До лікування', 'Before treatment'],
            [
              'Щонайменше за 2 тижні до початку. Якщо часу немає, лікування не відкладати, а щепити після одужання імунітету',
              'At least 2 weeks before the start. If there is no time, do not delay treatment; vaccinate after immune recovery',
            ],
            ['Лише якщо імунітет ще не пригнічений', 'Only while immunity is not yet suppressed'],
          ),
          row(
            ['cdc'],
            ['Під час хіміотерапії', 'During chemotherapy'],
            [
              'За можливості уникати, крім вакцини проти грипу. Зроблені в цей час щеплення повторити щонайменше через 3 місяці після лікування',
              'Avoid if possible, except influenza. Repeat vaccines given now at least 3 months after treatment',
            ],
            ['Протипоказані', 'Contraindicated'],
          ),
          row(
            ['cdc'],
            ['Після хіміотерапії', 'After chemotherapy'],
            [
              'Через 3 місяці, якщо імунітет відновився',
              'From 3 months, if immunity has recovered',
            ],
            [
              'Не раніше ніж через 3 місяці, у ремісії й з відновленим імунітетом',
              'No earlier than 3 months, in remission and with restored immunity',
            ],
          ),
          row(
            ['cdc'],
            ['Після ритуксимабу чи іншого анти-CD20', 'After rituximab or another anti-CD20'],
            [
              'Щонайменше через 6 місяців; для деяких препаратів радять довше',
              'At least 6 months; longer is advised for some drugs',
            ],
            ['Лише після відновлення імунітету', 'Only after immune recovery'],
          ),
          row(
            ['hct'],
            ['Після CAR-T', 'After CAR-T'],
            [
              'Через 3 місяці, якщо CD4 і В-клітин понад 0,2 × 10⁹/л, немає імуносупресії, а імуноглобулін не вводили 2 місяці',
              'From 3 months if CD4 and B cells are above 0.2 × 10⁹/L, without immunosuppression and without immunoglobulin for 2 months',
            ],
            [
              'Не раніше ніж через рік, з відновленим імунітетом',
              'No earlier than a year, with restored immunity',
            ],
          ),
        ],
      },
    },
    {
      id: 'splenectomy',
      title: text('Видалення селезінки або аспленія, дорослі', 'Splenectomy or asplenia, adults'),
      points: [
        point(
          'Планова операція: пневмококову, менінгококові й гемофільну (Hib) вакцини ввести щонайменше за 14 днів. Після термінової операції щепити, щойно стан стабілізується.',
          'Elective surgery: give the pneumococcal, meningococcal and Hib vaccines at least 14 days before. After urgent surgery, vaccinate as soon as the patient is stable.',
          'cdc',
        ),
        point(
          'Пневмокок, схема США: одна доза кон’югованої вакцини PCV20 або PCV21. Якщо є лише PCV15, через 8 тижнів чи пізніше додати PPSV23. Британська схема: PPV23 з повторенням кожні 5 років.',
          'Pneumococcus, US schedule: one dose of the conjugate vaccine PCV20 or PCV21. If only PCV15 is available, add PPSV23 at least 8 weeks later. UK schedule: PPV23, repeated every 5 years.',
          'cdc-adult',
          'greenbook',
        ),
        point(
          'Менінгокок ACWY, схема США: 2 дози з перервою від 8 тижнів, потім кожні 5 років. Британська схема: одна доза.',
          'Meningococcus ACWY, US schedule: 2 doses at least 8 weeks apart, then every 5 years. UK schedule: one dose.',
          'cdc-adult',
          'greenbook',
        ),
        point(
          'Менінгокок B, схема США: 3 дози (0, 1–2 і 6 місяців), повторна через рік, далі кожні 2–3 роки. Британська схема: 2 дози з перервою 4 тижні.',
          'Meningococcus B, US schedule: 3 doses (0, 1–2 and 6 months), a booster after a year, then every 2–3 years. UK schedule: 2 doses 4 weeks apart.',
          'cdc-adult',
          'greenbook',
        ),
        point(
          'Hib: одна доза, якщо раніше не щеплений. Грип: щороку.',
          'Hib: one dose if not vaccinated before. Influenza: every year.',
          'cdc-adult',
          'greenbook',
        ),
        point(
          'Вакцини захищають не від усіх штамів. Пояснити хворому: гарячка без селезінки є приводом негайно звернутися по допомогу. Розглянути профілактичний антибіотик, зазвичай феноксиметилпеніцилін.',
          'Vaccines do not cover every strain. Explain that fever without a spleen is a reason to seek help at once. Consider a prophylactic antibiotic, usually phenoxymethylpenicillin.',
          'greenbook',
        ),
      ],
    },
    {
      id: 'transplant',
      title: text(
        'Календар після трансплантації стовбурових клітин',
        'Calendar after stem cell transplant',
      ),
      table: {
        columns: [
          text('Проти чого', 'Against'),
          text('Коли починати', 'Start'),
          text('Скільки доз', 'Doses'),
        ],
        rows: [
          row(
            ['hct'],
            ['Пневмокок', 'Pneumococcus'],
            ['3–6 місяців', '3–6 months'],
            [
              '3 дози кон’югованої вакцини з перервою 1 місяць. Через 6 місяців PPSV23, а при хронічній реакції «трансплантат проти хазяїна» — четверта доза кон’югованої',
              '3 doses of conjugate vaccine a month apart. Six months later PPSV23, or a fourth conjugate dose in graft-versus-host disease',
            ],
          ),
          row(
            ['hct'],
            ['Гемофільна інфекція (Hib)', 'Haemophilus influenzae b'],
            [
              '3 місяці; у складі комбінованої вакцини 6 місяців',
              '3 months; 6 months as a combined vaccine',
            ],
            ['3 дози з перервою 1 місяць', '3 doses a month apart'],
          ),
          row(
            ['hct'],
            ['Дифтерія, правець, кашлюк', 'Diphtheria, tetanus, pertussis'],
            ['6 місяців', '6 months'],
            ['3 дози', '3 doses'],
          ),
          row(
            ['hct'],
            ['Гепатит B', 'Hepatitis B'],
            ['6–12 місяців, якщо немає імунітету', '6–12 months, if not immune'],
            ['3 дози: 0, 1 і 6 місяців', '3 doses: 0, 1 and 6 months'],
          ),
          row(
            ['hct'],
            ['Менінгокок', 'Meningococcus'],
            ['6 місяців', '6 months'],
            ['2 дози, за місцевими рекомендаціями', '2 doses, by local guidance'],
          ),
          row(
            ['hct'],
            ['Грип', 'Influenza'],
            [
              'Перед сезоном, від 6 місяців; під час спалаху раніше',
              'Before the season, from 6 months; earlier in an outbreak',
            ],
            [
              'Щороку 1 доза; другу через 3–4 тижні розглянути, якщо очікується слабка відповідь',
              '1 dose every year; consider a second after 3–4 weeks if a weak response is expected',
            ],
          ),
          row(
            ['hct'],
            ['Кір, паротит, краснуха (жива вакцина)', 'Measles, mumps, rubella (live)'],
            [
              'Після 24 місяців, лише без реакції «трансплантат проти хазяїна», без імуносупресії, без рецидиву і не раніше ніж через 3 місяці після імуноглобуліну',
              'After 24 months, only without graft-versus-host disease, immunosuppression or relapse, and at least 3 months after immunoglobulin',
            ],
            ['1 доза серонегативним', '1 dose if seronegative'],
          ),
        ],
      },
      points: [
        point(
          'Календар наведено за європейською настановою ECIL-7. Британська й американська починають більшість щеплень від 6 місяців.',
          'The calendar follows the European ECIL-7 guideline. The UK and US ones start most vaccines from 6 months.',
          'hct',
        ),
      ],
    },
    {
      id: 'zoster',
      title: text('Оперізувальний герпес', 'Shingles'),
      points: [
        point(
          'При імуносупресії застосовують лише рекомбінантну вакцину (Shingrix): 2 дози. Американська настанова радить її дорослим з імунодефіцитом від 19 років, незалежно від того, чи хворіли вони раніше.',
          'In immunosuppression only the recombinant vaccine (Shingrix) is used: 2 doses. The US guidance advises it for immunocompromised adults from 19 years, whether or not they have had shingles.',
          'cdc-adult',
        ),
      ],
    },
    {
      id: 'avoid',
      title: text('Чого не робити', 'What not to do'),
      tone: 'danger',
      points: [
        point(
          'Не вводьте живих вакцин під час хіміотерапії та імуносупресії: проти кору, паротиту, краснухи, вітряної віспи, жовтої гарячки, ротової проти поліомієліту, назальної проти грипу.',
          'Do not give live vaccines during chemotherapy or immunosuppression: measles, mumps, rubella, varicella, yellow fever, oral polio, nasal influenza.',
          'cdc',
          'hct',
        ),
        point(
          'Преднізолон 20 мг на добу і більше протягом 14 днів і довше вважають імуносупресією, за якої живі вакцини небезпечні.',
          'Prednisolone 20 mg a day or more for 14 days or longer counts as immunosuppression in which live vaccines are unsafe.',
          'cdc',
        ),
      ],
    },
  ],
  sources: [
    {
      id: 'cdc',
      name: 'CDC, General Best Practice Guidelines for Immunization: Altered Immunocompetence',
      url: 'https://www.cdc.gov/vaccines/hcp/imz-best-practices/altered-immunocompetence.html',
      checkedOn: '2026-12-25',
    },
    {
      id: 'cdc-adult',
      name: 'CDC, Adult Immunization Schedule: Notes',
      url: 'https://www.cdc.gov/vaccines/hcp/imz-schedules/adult-notes.html',
      checkedOn: '2026-12-25',
    },
    {
      id: 'greenbook',
      name: 'UK Green Book, chapter 7: Immunisation of individuals with underlying medical conditions, January 2020',
      url: 'https://assets.publishing.service.gov.uk/media/5e18a52940f0b65dc1918763/Greenbook_chapter_7_Immunsing_immunosupressed.pdf',
      checkedOn: '2026-12-25',
    },
    {
      id: 'hct',
      name: 'Vaccination after haematopoietic cell transplant and CAR-T therapy, review with a table of international guidelines (ECIL-7, UK, ACIP)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10909447/',
      checkedOn: '2026-12-25',
    },
  ],
}

export default guide
