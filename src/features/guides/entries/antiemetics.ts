import { point, row, text, type Guide } from '../types'

const guide: Guide = {
  id: 'antiemetics',
  title: text('Нудота і блювання: профілактика', 'Nausea and vomiting: prevention'),
  summary: text(
    'Профілактику вибирають за найбільш еметогенним препаратом схеми й дають до введення, а не коли вже нудить. Тут: до якої групи належить препарат і що призначити.',
    'Prevention is chosen by the most emetogenic drug of the regimen and given before the infusion, not once nausea has begun. Here: which group a drug belongs to and what to prescribe.',
  ),
  keywords: [
    'нудота',
    'блювання',
    'протиблювотні',
    'антиеметики',
    'еметогенність',
    'ондансетрон',
    'гранісетрон',
    'палоносетрон',
    'апрепітант',
    'фосапрепітант',
    'оланзапін',
    'дексаметазон',
    'метоклопрамід',
    'nausea',
    'vomiting',
    'antiemetic',
    'CINV',
    'emetic risk',
  ],
  sections: [
    {
      id: 'risk',
      title: text('Ризик препарату без профілактики', 'Risk of the drug without prevention'),
      table: {
        columns: [text('Ризик', 'Risk'), text('Внутрішньовенні препарати', 'Intravenous drugs')],
        rows: [
          row(
            ['seom'],
            ['Високий, понад 90 %', 'High, above 90%'],
            [
              'Антрациклін разом із циклофосфамідом (зокрема CHOP), цисплатин, дакарбазин, циклофосфамід понад 1500 мг/м², доксорубіцин від 60 мг/м², іфосфамід від 2 г/м² на введення, карбоплатин AUC від 4, кармустин понад 250 мг/м², мелфалан від 140 мг/м²',
              'Anthracycline with cyclophosphamide (including CHOP), cisplatin, dacarbazine, cyclophosphamide above 1500 mg/m², doxorubicin 60 mg/m² or more, ifosfamide 2 g/m² or more per dose, carboplatin AUC 4 or more, carmustine above 250 mg/m², melphalan 140 mg/m² or more',
            ],
          ),
          row(
            ['seom'],
            ['Помірний, 30–90 %', 'Moderate, 30–90%'],
            [
              'Азацитидин, бендамустин, бусульфан, даунорубіцин, ідарубіцин, доксорубіцин менше 60 мг/м², циклофосфамід до 1500 мг/м², цитарабін понад 200 мг/м², метотрексат від 250 мг/м², іфосфамід менше 2 г/м², мелфалан менше 140 мг/м², оксаліплатин, клофарабін',
              'Azacitidine, bendamustine, busulfan, daunorubicin, idarubicin, doxorubicin below 60 mg/m², cyclophosphamide up to 1500 mg/m², cytarabine above 200 mg/m², methotrexate 250 mg/m² or more, ifosfamide below 2 g/m², melphalan below 140 mg/m², oxaliplatin, clofarabine',
            ],
          ),
          row(
            ['seom'],
            ['Низький, 10–30 %', 'Low, 10–30%'],
            [
              'Брентуксимаб, полатузумаб, карфілзоміб, гемцитабін, етопозид, цитарабін 100–200 мг/м², метотрексат 50–250 мг/м², мітоксантрон, триоксид миш’яку, ізатуксимаб, гемтузумаб, інотузумаб, тіотепа',
              'Brentuximab, polatuzumab, carfilzomib, gemcitabine, etoposide, cytarabine 100–200 mg/m², methotrexate 50–250 mg/m², mitoxantrone, arsenic trioxide, isatuximab, gemtuzumab, inotuzumab, thiotepa',
            ],
          ),
          row(
            ['seom'],
            ['Мінімальний, до 10 %', 'Minimal, below 10%'],
            [
              'Ритуксимаб, обінутузумаб, даратумумаб, бортезоміб, вінкристин, вінбластин, блеоміцин, ніволумаб, пембролізумаб, децитабін, кладрибін, флударабін, аспарагіназа, блінатумомаб',
              'Rituximab, obinutuzumab, daratumumab, bortezomib, vincristine, vinblastine, bleomycin, nivolumab, pembrolizumab, decitabine, cladribine, fludarabine, asparaginase, blinatumomab',
            ],
          ),
          row(
            ['seom'],
            ['Таблетки, 30 % і більше', 'Oral drugs, 30% or more'],
            [
              'Мідостаурин, селінексор, прокарбазин, бусульфан від 4 мг/добу, циклофосфамід від 100 мг/м²/добу, етопозид, іматиніб понад 400 мг/добу, бозутиніб понад 400 мг/добу, азацитидин, енасиденіб, федратиніб, ломустин',
              'Midostaurin, selinexor, procarbazine, busulfan 4 mg/day or more, cyclophosphamide 100 mg/m²/day or more, etoposide, imatinib above 400 mg/day, bosutinib above 400 mg/day, azacitidine, enasidenib, fedratinib, lomustine',
            ],
          ),
        ],
      },
    },
    {
      id: 'prevention',
      title: text('Що призначити', 'What to prescribe'),
      table: {
        columns: [
          text('Ризик', 'Risk'),
          text('День 1, до введення', 'Day 1, before treatment'),
          text('Наступні дні', 'Following days'),
        ],
        rows: [
          row(
            ['seom'],
            ['Високий', 'High'],
            [
              'Чотири препарати: апрепітант 125 мг усередину (або фосапрепітант 150 мг в/в) + палоносетрон 0,25 мг в/в або ондансетрон 8 мг + дексаметазон 12 мг + оланзапін 5–10 мг',
              'Four drugs: aprepitant 125 mg orally (or fosaprepitant 150 mg IV) + palonosetron 0.25 mg IV or ondansetron 8 mg + dexamethasone 12 mg + olanzapine 5–10 mg',
            ],
            [
              'Апрепітант 80 мг на 2–3 день, якщо в 1 день його давали всередину; оланзапін 5–10 мг на 2–4 день; дексаметазон 8 мг на 2–4 день, але не після антрацикліну з циклофосфамідом (так радять ASCO і MASCC/ESMO)',
              'Aprepitant 80 mg on days 2–3 if it was given orally on day 1; olanzapine 5–10 mg on days 2–4; dexamethasone 8 mg on days 2–4, but not after an anthracycline with cyclophosphamide (ASCO and MASCC/ESMO advice)',
            ],
          ),
          row(
            ['seom'],
            ['Помірний', 'Moderate'],
            [
              'Два препарати: палоносетрон 0,25 мг в/в або ондансетрон 8 мг в/в + дексаметазон 8 мг. За додаткових чинників ризику можна додати апрепітант',
              'Two drugs: palonosetron 0.25 mg IV or ondansetron 8 mg IV + dexamethasone 8 mg. Aprepitant may be added when there are other risk factors',
            ],
            [
              'Зазвичай не потрібно. Після циклофосфаміду, доксорубіцину чи оксаліплатину можна дексаметазон 8 мг на 2–3 день',
              'Usually nothing. After cyclophosphamide, doxorubicin or oxaliplatin, dexamethasone 8 mg on days 2–3 is an option',
            ],
          ),
          row(
            ['seom'],
            ['Низький', 'Low'],
            [
              'Один препарат: дексаметазон 4–8 мг, або ондансетрон 8 мг, або метоклопрамід 10–20 мг',
              'One drug: dexamethasone 4–8 mg, or ondansetron 8 mg, or metoclopramide 10–20 mg',
            ],
            ['Не потрібно', 'Nothing'],
          ),
          row(
            ['seom'],
            ['Мінімальний', 'Minimal'],
            ['Нічого, якщо раніше не нудило', 'Nothing, unless there was nausea before'],
            ['Не потрібно', 'Nothing'],
          ),
          row(
            ['seom'],
            ['Таблетки, 30 % і більше', 'Oral drugs, 30% or more'],
            [
              'Ондансетрон або інший препарат цієї групи до прийому',
              'Ondansetron or another drug of its class before the dose',
            ],
            ['Щодня, поки триває лікування', 'Daily for as long as treatment lasts'],
          ),
        ],
      },
    },
    {
      id: 'practice',
      title: text('Практичні випадки', 'In practice'),
      points: [
        point(
          'Схема на кілька днів: препарат групи ондансетрону й дексаметазон у дні введення, потім дексаметазон ще 2–3 дні, якщо схема дає відстрочену нудоту. Без апрепітанту кращий палоносетрон.',
          'Multi-day regimen: a drug of the ondansetron class and dexamethasone on treatment days, then dexamethasone for another 2–3 days if the regimen causes delayed nausea. Without aprepitant, palonosetron is preferred.',
          'seom',
        ),
        point(
          'Хворого нудить попри профілактику: додайте препарат з іншим механізмом. Оланзапін у прямому порівнянні був дієвішим за метоклопрамід. На наступному циклі дайте профілактику на рівень вище.',
          'Nausea despite prevention: add a drug with a different mechanism. Olanzapine beat metoclopramide in a direct comparison. In the next cycle use prevention one level higher.',
          'seom',
        ),
        point(
          'Перш ніж посилювати протиблювотні, виключіть інші причини: гіперкальціємію, непрохідність кишок, ураження ЦНС, опіоїди.',
          'Before stepping up antiemetics, rule out other causes: hypercalcaemia, bowel obstruction, CNS disease, opioids.',
          'seom',
        ),
        point(
          'Нудота ще до введення («від самої думки про крапельницю»): лоразепам 0,5–2 мг увечері напередодні й ще раз за 1–2 години до введення.',
          'Nausea before the infusion, from the thought of it alone: lorazepam 0.5–2 mg the evening before and again 1–2 hours before treatment.',
          'seom',
        ),
        point(
          'Селінексор потребує профілактики до першої таблетки і протягом лікування.',
          'Selinexor needs antiemetics before the first tablet and throughout treatment.',
          'selinexor',
        ),
      ],
    },
    {
      id: 'avoid',
      title: text('На що зважати', 'Watch out'),
      tone: 'danger',
      points: [
        point(
          'Оланзапін спричиняє сонливість. Літнім і вже загальмованим хворим давайте 5 мг.',
          'Olanzapine causes drowsiness. Give 5 mg to older patients and to those who are already sedated.',
          'seom',
        ),
        point(
          'Апрепітант приблизно вдвічі підвищує рівень дексаметазону. Дози дексаметазону в таблиці для високого ризику вже це враховують, збільшувати їх не треба.',
          'Aprepitant roughly doubles dexamethasone exposure. The dexamethasone doses in the high-risk row already allow for this and should not be raised.',
          'aprepitant',
        ),
        point(
          'Ондансетрон подовжує інтервал QT. Якщо схема містить нілотиніб, гілтеритиніб, івосиденіб чи триоксид миш’яку, перевірте ЕКГ, калій і магній.',
          'Ondansetron prolongs the QT interval. If the regimen contains nilotinib, gilteritinib, ivosidenib or arsenic trioxide, check the ECG, potassium and magnesium.',
          'ondansetron',
        ),
      ],
    },
  ],
  links: [
    {
      label: text('Токсичність нових препаратів', 'Toxicity of the newer drugs'),
      to: '/guides/targeted-toxicity',
    },
  ],
  sources: [
    {
      id: 'seom',
      name: 'SEOM clinical guideline: update on antiemetic prophylaxis (2021), with the ASCO, NCCN and MASCC/ESMO tables side by side. Clin Transl Oncol, 2022',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8986698/',
      checkedOn: '2026-12-25',
    },
    {
      id: 'aprepitant',
      name: 'Aprepitant, FDA label',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f58b8944-93ee-4be1-a238-cc0061ddd93a',
      checkedOn: '2026-12-25',
    },
    {
      id: 'selinexor',
      name: 'Xpovio (selinexor), FDA label',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f6dd2682-75a6-4863-90a8-a3197f6f78a8',
      checkedOn: '2026-12-25',
    },
    {
      id: 'ondansetron',
      name: 'Ondansetron, FDA label',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8e24f935-87fe-4b6a-b265-60b1039f38d5',
      checkedOn: '2026-12-25',
    },
  ],
}

export default guide
