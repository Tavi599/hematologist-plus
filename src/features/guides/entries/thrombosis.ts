import { point, row, text, type Guide } from '../types'

const guide: Guide = {
  id: 'thrombosis',
  title: text(
    'Тромбоз і антикоагулянти при низьких тромбоцитах',
    'Thrombosis and anticoagulants at low platelets',
  ),
  summary: text(
    'Низькі тромбоцити не захищають від тромбозу. Тут зібрано, яку дозу антикоагулянту давати за якої кількості тромбоцитів і коли зупиняти препарат перед люмбальною пункцією.',
    'A low platelet count does not protect from thrombosis. This page gives the anticoagulant dose for each platelet level and says when to stop the drug before a lumbar puncture.',
  ),
  keywords: [
    'тромбоз',
    'тромбоемболія',
    'ТЕЛА',
    'ТГВ',
    'антикоагулянт',
    'гепарин',
    'еноксапарин',
    'апіксабан',
    'ривароксабан',
    'варфарин',
    'аспірин',
    'фібриляція передсердь',
    'люмбальна пункція',
    'тромбоцитопенія',
    'VTE',
    'DVT',
    'PE',
    'LMWH',
    'DOAC',
    'anticoagulation',
    'lumbar puncture',
  ],
  sections: [
    {
      id: 'vte',
      title: text(
        'Гострий венозний тромбоз: доза за тромбоцитами',
        'Acute venous thrombosis: dose by platelets',
      ),
      table: {
        columns: [
          text('Тромбоцити', 'Platelets'),
          text('Лікування', 'Treatment'),
          text('Профілактика, якщо вона показана', 'Prophylaxis, when indicated'),
        ],
        rows: [
          row(
            ['eha'],
            ['50 × 10⁹/л і більше', '50 × 10⁹/L or more'],
            [
              'Повна лікувальна доза. Якщо кількість тромбоцитів нестабільна, краще низькомолекулярний гепарин, ніж прямий пероральний антикоагулянт чи варфарин.',
              'Full therapeutic dose. If the count is unstable, low-molecular-weight heparin is preferred to a direct oral anticoagulant or warfarin.',
            ],
            [
              'Звичайна профілактична доза низькомолекулярного гепарину, апіксабану або ривароксабану.',
              'Standard prophylactic dose of low-molecular-weight heparin, apixaban or rivaroxaban.',
            ],
          ),
          row(
            ['eha'],
            ['25–50 × 10⁹/л', '25–50 × 10⁹/L'],
            [
              'Лише низькомолекулярний гепарин: половина лікувальної дози або профілактична доза, зваживши ризик кровотечі. Прямі пероральні антикоагулянти й варфарин не давати.',
              'Low-molecular-weight heparin only: half the therapeutic dose or a prophylactic dose, after weighing the bleeding risk. No direct oral anticoagulants or warfarin.',
            ],
            [
              'Можна розглянути профілактичну дозу низькомолекулярного гепарину, якщо немає інших чинників кровотечі, а тромбоцити стабільні або їх часто перевіряють.',
              'A prophylactic dose of low-molecular-weight heparin may be considered if there are no other bleeding risks and the count is stable or closely monitored.',
            ],
          ),
          row(
            ['eha'],
            ['Менше 25 × 10⁹/л', 'Below 25 × 10⁹/L'],
            ['Антикоагулянт зупинити.', 'Hold the anticoagulant.'],
            ['Медикаментозної профілактики не проводити.', 'No drug prophylaxis.'],
          ),
        ],
      },
      points: [
        point(
          'Щойно тромбоцити підросли, поверніться до повної дози: зменшена доза є тимчасовою.',
          'Return to the full dose as soon as the platelets allow: the reduced dose is temporary.',
          'eha',
        ),
        point(
          'Еноксапарин при тромбозі глибоких вен: 1 мг/кг підшкірно кожні 12 годин. Якщо кліренс креатиніну менший за 30 мл/хв, 1 мг/кг один раз на добу. Половина лікувальної дози за звичайної функції нирок — це 0,5 мг/кг кожні 12 годин.',
          'Enoxaparin for deep vein thrombosis: 1 mg/kg subcutaneously every 12 hours. With creatinine clearance below 30 mL/min, 1 mg/kg once daily. Half the therapeutic dose with normal kidney function is 0.5 mg/kg every 12 hours.',
          'enoxaparin',
          'eha',
        ),
      ],
    },
    {
      id: 'very-high-risk',
      title: text(
        'Коли зупиняти антикоагулянт небезпечно',
        'When stopping the anticoagulant is dangerous',
      ),
      points: [
        point(
          'Дуже високий ризик мають хворі зі свіжою легеневою емболією, свіжим проксимальним тромбозом глибоких вен ноги, гострим коронарним синдромом, механічним клапаном серця або з фібриляцією передсердь і артеріальною емболією за останній місяць.',
          'Very high risk means recent pulmonary embolism, recent proximal deep vein thrombosis of the leg, acute coronary syndrome, a mechanical heart valve, or atrial fibrillation with arterial embolism within the past month.',
          'eha',
        ),
        point(
          'У них при тромбоцитах нижче 50 можна переливати тромбоцити до 40–50 × 10⁹/л і водночас давати повну дозу низькомолекулярного гепарину, але не довше 14 днів. Це виняток, а не звичайна практика. Якщо вдалося досягти лише 25–40, дозу гепарину зменшують.',
          'With platelets below 50 they may be transfused to 40–50 × 10⁹/L while receiving full-dose low-molecular-weight heparin, for no more than 14 days. This is an exception, not routine practice. If only 25–40 is reached, the heparin dose is reduced.',
          'eha',
        ),
        point(
          'Якщо антикоагулянт неможливий, а тромбозу ноги чи легеневій емболії менше 30 днів, обговоріть тимчасовий кава-фільтр. При тромбозі руки, пов’язаному з катетером, розгляньте видалення катетера.',
          'If anticoagulation is impossible and the leg thrombosis or pulmonary embolism is less than 30 days old, discuss a retrievable vena cava filter. For a catheter-related arm thrombosis, consider removing the catheter.',
          'eha',
        ),
      ],
    },
    {
      id: 'arterial',
      title: text(
        'Фібриляція передсердь, клапани, аспірин',
        'Atrial fibrillation, valves, aspirin',
      ),
      points: [
        point(
          'Фібриляція передсердь при тромбоцитах 25–50: якщо зниження буде коротким, антикоагулянт тимчасово зупиняють, крім хворих із дуже високим ризиком. Якщо тромбоцити стабільно низькі тижнями чи місяцями, а ризик дуже високий, можлива половина лікувальної дози низькомолекулярного гепарину.',
          'Atrial fibrillation with platelets of 25–50: if the drop will be brief, hold the anticoagulant, except at very high risk. If the count stays low for weeks or months and the risk is very high, half the therapeutic dose of low-molecular-weight heparin is possible.',
          'eha',
        ),
        point(
          'Механічний клапан: при стабільних 40–50 × 10⁹/л можливий варфарин із цільовим МНВ 2. При 25–40 або нестабільному МНВ — половина лікувальної дози низькомолекулярного гепарину.',
          'Mechanical valve: with a stable 40–50 × 10⁹/L, warfarin with a target INR of 2 is possible. At 25–40 or with an unstable INR, half the therapeutic dose of low-molecular-weight heparin.',
          'eha',
        ),
        point(
          'Аспірин у малій дозі при тромбоцитах 25–50 продовжують, лише якщо є додаткові чинники серцево-судинного ризику.',
          'At platelets of 25–50, low-dose aspirin is continued only when there are additional cardiovascular risk factors.',
          'eha',
        ),
      ],
    },
    {
      id: 'lumbar-puncture',
      title: text(
        'Перед люмбальною пункцією та інтратекальним введенням',
        'Before a lumbar puncture or intrathecal injection',
      ),
      table: {
        columns: [
          text('Препарат', 'Drug'),
          text('Остання доза до пункції', 'Last dose before'),
          text('Перша доза після', 'First dose after'),
        ],
        rows: [
          row(
            ['l49'],
            [
              'Низькомолекулярний гепарин, профілактична доза',
              'Low-molecular-weight heparin, prophylactic dose',
            ],
            ['за 12 годин', '12 hours'],
            ['через 4 години', '4 hours'],
          ),
          row(
            ['l49'],
            [
              'Низькомолекулярний гепарин, лікувальна доза',
              'Low-molecular-weight heparin, therapeutic dose',
            ],
            ['за 24 години', '24 hours'],
            [
              'через 4 години; через 24, якщо пункція була травматичною',
              '4 hours; 24 if the puncture was traumatic',
            ],
          ),
          row(
            ['l49'],
            ['Ривароксабан, апіксабан', 'Rivaroxaban, apixaban'],
            ['за 24 години', '24 hours'],
            ['через 6 годин', '6 hours'],
          ),
          row(
            ['l49'],
            ['Дабігатран', 'Dabigatran'],
            ['за 48 годин', '48 hours'],
            ['через 6 годин', '6 hours'],
          ),
          row(
            ['l49'],
            ['Варфарин', 'Warfarin'],
            [
              'за 5 діб, перевірити МНВ: має бути не вище 1,4',
              '5 days, check that the INR is 1.4 or lower',
            ],
            ['через 12 годин', '12 hours'],
          ),
          row(
            ['l49'],
            ['Аспірин 75 мг', 'Aspirin 75 mg'],
            ['не зупиняти', 'continue'],
            ['без перерви', 'no delay'],
          ),
          row(
            ['l49'],
            ['Клопідогрель', 'Clopidogrel'],
            ['за 7 діб; розглянути заміну на аспірин', '7 days; consider aspirin instead'],
            ['через 6 годин', '6 hours'],
          ),
        ],
      },
      points: [
        point(
          'Ці терміни наведено для кліренсу креатиніну 50 мл/хв і більше. За гіршої функції нирок препарат виводиться довше, тому термін треба збільшувати.',
          'These times apply to a creatinine clearance of 50 mL/min or more. With worse kidney function the drug clears more slowly, so wait longer.',
          'l49',
        ),
        point(
          'У тому самому протоколі при тромбоцитах нижче 40 × 10⁹/л перед інтратекальним введенням переливають тромбоцити.',
          'The same protocol transfuses platelets before an intrathecal injection when the count is below 40 × 10⁹/L.',
          'l49',
        ),
      ],
    },
    {
      id: 'avoid',
      title: text('На що зважати', 'Watch out'),
      tone: 'danger',
      points: [
        point(
          'Ібрутиніб разом з антикоагулянтом чи антиагрегантом підвищує ризик великої кровотечі. Перед операцією й після неї зважте перерву щонайменше 3–7 днів.',
          'Ibrutinib with an anticoagulant or antiplatelet drug raises the risk of major bleeding. Around surgery, consider withholding it for at least 3–7 days before and after.',
          'ibrutinib',
        ),
        point(
          'Високий ризик кровотечі: недавня велика кровотеча, гостра лейкемія, хронічна хвороба нирок 3 стадії та вище, пухлина головного мозку.',
          'High bleeding risk: recent major bleeding, acute leukaemia, chronic kidney disease stage 3 or worse, a brain tumour.',
          'eha',
        ),
      ],
    },
  ],
  links: [{ label: text('Шкали ризику тромбозу', 'Thrombosis risk scores'), to: '/scores' }],
  sources: [
    {
      id: 'eha',
      name: 'Falanga A. et al. EHA guidelines on antithrombotic treatments in thrombocytopenic patients with cancer. HemaSphere, 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9281983/',
      checkedOn: '2026-12-25',
    },
    {
      id: 'l49',
      name: 'Oxford NSSG, L.49 R-CODOX-M/R-IVAC, Table 2: medicines before intrathecal therapy',
      url: 'https://nssg.oxford-haematology.org.uk/lymphoma/documents/lymphoma-chemo-protocols/L-49-r-codox-m-r-ivac.pdf',
      checkedOn: '2026-12-25',
    },
    {
      id: 'enoxaparin',
      name: 'Enoxaparin, FDA label',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a694bbc3-4eb0-4c1e-b4ff-b8abc3e5148e',
      checkedOn: '2026-12-25',
    },
    {
      id: 'ibrutinib',
      name: 'Imbruvica (ibrutinib), FDA label',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0dfd0279-ff17-4ea9-89be-9803c71bab44',
      checkedOn: '2026-12-25',
    },
  ],
}

export default guide
