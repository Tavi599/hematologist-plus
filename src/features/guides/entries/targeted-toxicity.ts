import { point, row, text, type Guide } from '../types'

const DAILYMED = 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid='

const guide: Guide = {
  id: 'targeted-toxicity',
  title: text('Токсичність нових препаратів: що робити', 'Toxicity of the newer drugs: what to do'),
  summary: text(
    'Нейропатія, діарея, висип, подовження QT, кровотеча та імунні ускладнення: коли продовжувати, коли зробити перерву, а коли відмінити препарат назавжди.',
    'Neuropathy, diarrhoea, rash, QT prolongation, bleeding and immune complications: when to go on, when to pause and when to stop the drug for good.',
  ),
  keywords: [
    'токсичність',
    'побічна дія',
    'нейропатія',
    'полінейропатія',
    'діарея',
    'коліт',
    'пневмоніт',
    'висип',
    'QT',
    'інгібітор PD-1',
    'імунні ускладнення',
    'бортезоміб',
    'брентуксимаб',
    'адцетрис',
    'полатузумаб',
    'талідомід',
    'леналідомід',
    'ніволумаб',
    'пембролізумаб',
    'ібрутиніб',
    'іделалісиб',
    'нілотиніб',
    'neuropathy',
    'diarrhoea',
    'rash',
    'checkpoint inhibitor',
    'irAE',
    'BTK',
  ],
  sections: [
    {
      id: 'grades',
      title: text('Як оцінити нейропатію', 'How to grade neuropathy'),
      points: [
        point(
          '1 ступінь: скарг немає або є лише легке поколювання чи зниження рефлексів. 2 ступінь: важко готувати, купувати, користуватися телефоном. 3 ступінь: важко самостійно вдягатися, їсти, митися. 4 ступінь: загроза життю.',
          'Grade 1: no complaints, or only mild tingling or reduced reflexes. Grade 2: cooking, shopping or using the phone is difficult. Grade 3: dressing, eating or washing without help is difficult. Grade 4: life-threatening.',
          'bortezomib',
        ),
        point(
          'Питайте про оніміння, біль і слабкість перед кожним циклом: хворий може не сказати сам, а пошкодження нерва буває незворотним.',
          'Ask about numbness, pain and weakness before every cycle: patients may not mention it, and nerve damage can be permanent.',
          'thalidomide',
        ),
      ],
    },
    {
      id: 'neuropathy',
      title: text('Нейропатія: зміна дози', 'Neuropathy: dose changes'),
      table: {
        columns: [
          text('Препарат', 'Drug'),
          text('Зменшити дозу', 'Reduce'),
          text('Зробити перерву', 'Pause'),
          text('Відмінити', 'Stop'),
        ],
        rows: [
          row(
            ['bortezomib'],
            ['Бортезоміб', 'Bortezomib'],
            [
              '1 ступінь з болем або 2 ступінь: до 1 мг/м²',
              'Grade 1 with pain, or grade 2: to 1 mg/m²',
            ],
            [
              '2 ступінь з болем або 3 ступінь: до зникнення токсичності, потім 0,7 мг/м² раз на тиждень',
              'Grade 2 with pain, or grade 3: until toxicity resolves, then 0.7 mg/m² once a week',
            ],
            ['4 ступінь', 'Grade 4'],
          ),
          row(
            ['brentuximab'],
            ['Брентуксимаб самостійно (1,8 мг/кг)', 'Brentuximab alone (1.8 mg/kg)'],
            [
              'Після перерви: 1,2 мг/кг, не більше 120 мг',
              'After the pause: 1.2 mg/kg, no more than 120 mg',
            ],
            [
              'Нова чи сильніша нейропатія 2–3 ступеня: до повернення до 1 ступеня або вихідного стану',
              'New or worse grade 2–3 neuropathy: until grade 1 or baseline',
            ],
            ['4 ступінь', 'Grade 4'],
          ),
          row(
            ['brentuximab'],
            [
              'Брентуксимаб із хіміотерапією кожні 2 тижні (1,2 мг/кг)',
              'Brentuximab with chemotherapy every 2 weeks (1.2 mg/kg)',
            ],
            [
              '2 ступінь: до 0,9 мг/кг, не більше 90 мг',
              'Grade 2: to 0.9 mg/kg, no more than 90 mg',
            ],
            ['3 ступінь: до 2 ступеня, потім 0,9 мг/кг', 'Grade 3: until grade 2, then 0.9 mg/kg'],
            ['4 ступінь', 'Grade 4'],
          ),
          row(
            ['polatuzumab'],
            ['Полатузумаб, порушення чутливості', 'Polatuzumab, sensory'],
            [
              '2 ступінь, що не минув до наступного введення: на один рівень (перше зниження: з 1,8 до 1,4 мг/кг)',
              'Grade 2 persisting at the next dose: by one level (first reduction: from 1.8 to 1.4 mg/kg)',
            ],
            [
              '3 ступінь: до 2 ступеня, потім на рівень нижче',
              'Grade 3: until grade 2, then one level lower',
            ],
            ['4 ступінь', 'Grade 4'],
          ),
          row(
            ['polatuzumab'],
            ['Полатузумаб, м’язова слабкість', 'Polatuzumab, motor'],
            ['Після перерви: на один рівень', 'After the pause: by one level'],
            ['2–3 ступінь: до 1 ступеня', 'Grade 2–3: until grade 1'],
            ['4 ступінь', 'Grade 4'],
          ),
        ],
      },
      points: [
        point(
          'Талідомід: оглядайте щомісяця перші 3 місяці, далі регулярно. Нейропатія від нього може з’явитися навіть після відміни.',
          'Thalidomide: examine monthly for the first 3 months, then regularly. Its neuropathy may appear even after the drug is stopped.',
          'thalidomide',
        ),
      ],
    },
    {
      id: 'diarrhoea',
      title: text('Діарея', 'Diarrhoea'),
      points: [
        point(
          'Спершу подумайте про причину. Діарея на іделалісибі чи інгібіторі PD-1 може бути імунним колітом, і тоді лоперамід лише приховує проблему.',
          'Think of the cause first. Diarrhoea on idelalisib or a PD-1 inhibitor may be immune colitis, and then loperamide only hides the problem.',
          'idelalisib',
          'nivolumab',
        ),
        point(
          'Іделалісиб. На 4–6 випорожнень на добу більше, ніж звичайно: дозу зберегти, оцінювати щонайменше раз на тиждень. На 7 і більше або потрібна госпіталізація: перерва до одужання, потім 100 мг двічі на добу. Загроза життю або перфорація кишки: відмінити назавжди.',
          'Idelalisib. Four to six stools a day above usual: keep the dose, review at least weekly. Seven or more, or admission needed: pause until resolved, then 100 mg twice daily. Life-threatening diarrhoea or bowel perforation: stop for good.',
          'idelalisib',
        ),
        point(
          'Леналідомід може спричиняти діарею через жовчні кислоти. Тоді допомагає колестирамін 4 г раз на добу; за потреби 2–3 рази. Інші ліки приймати за 1 годину до нього або через 6 годин після.',
          'Lenalidomide can cause bile acid diarrhoea. Colestyramine 4 g once daily helps, up to 2–3 times a day if needed. Take other medicines 1 hour before or 6 hours after it.',
          'mm38',
        ),
        point(
          'Лоперамід при неінфекційній діареї: 4 мг після першого рідкого випорожнення, далі 2 мг кожні 4 години за потреби, не більше 16 мг на добу.',
          'Loperamide for non-infectious diarrhoea: 4 mg after the first loose stool, then 2 mg every 4 hours if needed, no more than 16 mg a day.',
          'mm38',
        ),
      ],
    },
    {
      id: 'rash',
      title: text('Висип', 'Rash'),
      points: [
        point(
          'Леналідомід: при висипі 2–3 ступеня зважте перерву або відміну. Висип 4 ступеня, пухирі чи відшарування шкіри: відмінити назавжди. Якщо на талідоміді був висип 4 ступеня, леналідомід не призначають.',
          'Lenalidomide: with a grade 2–3 rash consider a pause or stopping. Grade 4 rash, blisters or peeling skin: stop for good. After a grade 4 rash on thalidomide, lenalidomide is not given.',
          'lenalidomide',
        ),
        point(
          'Висип разом із гарячкою, збільшеними лімфовузлами, еозинофілією чи ураженням печінки може бути DRESS-синдромом. Препарат зупиняють одразу.',
          'A rash with fever, enlarged lymph nodes, eosinophilia or liver injury may be DRESS syndrome. Stop the drug at once.',
          'lenalidomide',
        ),
        point(
          'Інгібітор PD-1: за підозри на синдром Стівенса—Джонсона, токсичний епідермальний некроліз чи DRESS зробити перерву, за підтвердження відмінити назавжди.',
          'PD-1 inhibitor: withhold if Stevens–Johnson syndrome, toxic epidermal necrolysis or DRESS is suspected, stop for good if confirmed.',
          'nivolumab',
        ),
      ],
    },
    {
      id: 'qt',
      title: text('Подовження QT', 'QT prolongation'),
      table: {
        columns: [
          text('Препарат', 'Drug'),
          text('Коли зупинити', 'When to pause'),
          text('Як повернутися', 'How to resume'),
        ],
        rows: [
          row(
            ['nilotinib'],
            ['Нілотиніб (Тасигна)', 'Nilotinib (Tasigna)'],
            ['QTc понад 480 мс', 'QTc above 480 ms'],
            [
              'Якщо за 2 тижні QTcF менше 450 мс і в межах 20 мс від вихідного, та сама доза. Якщо 450–480 мс, 400 мг раз на добу. Якщо й на ній понад 480 мс, відмінити',
              'If within 2 weeks QTcF is below 450 ms and within 20 ms of baseline, the same dose. If 450–480 ms, 400 mg once daily. If still above 480 ms on that dose, stop',
            ],
          ),
          row(
            ['gilteritinib'],
            ['Гілтеритиніб', 'Gilteritinib'],
            ['QTc понад 500 мс', 'QTc above 500 ms'],
            [
              '80 мг, коли QTc не більший за 480 мс або в межах 30 мс від вихідного',
              '80 mg once QTc is 480 ms or less, or within 30 ms of baseline',
            ],
          ),
          row(
            ['ivosidenib'],
            ['Івосиденіб', 'Ivosidenib'],
            ['QTc понад 480 мс', 'QTc above 480 ms'],
            [
              'Коли QTc повернеться до 480 мс або менше: 500 мг. Якщо було понад 500 мс, відновлювати з 250 мг',
              'Once QTc is 480 ms or less: 500 mg. If it had exceeded 500 ms, resume at 250 mg',
            ],
          ),
          row(
            ['arsenic'],
            ['Триоксид миш’яку', 'Arsenic trioxide'],
            [
              'QTc понад 450 мс у чоловіків і 460 мс у жінок (за формулою Фремінгема)',
              'QTc above 450 ms in men and 460 ms in women (Framingham formula)',
            ],
            [
              'Після нормалізації: 0,075 мг/кг тиждень, потім 0,11 мг/кг тиждень, далі 0,15 мг/кг',
              'Once normal: 0.075 mg/kg for a week, then 0.11 mg/kg for a week, then 0.15 mg/kg',
            ],
          ),
        ],
      },
      points: [
        point(
          'В усіх випадках виправте калій і магній та перегляньте інші ліки, що подовжують QT.',
          'In every case correct potassium and magnesium and review other drugs that prolong QT.',
          'nilotinib',
          'ivosidenib',
        ),
        point(
          'Івосиденіб: ЕКГ до початку, щотижня перші 3 тижні, далі щомісяця.',
          'Ivosidenib: ECG before the start, weekly for the first 3 weeks, then monthly.',
          'ivosidenib',
        ),
      ],
    },
    {
      id: 'pd1',
      title: text(
        'Імунні ускладнення інгібіторів PD-1 (на прикладі ніволумабу)',
        'Immune complications of PD-1 inhibitors (nivolumab as the example)',
      ),
      table: {
        columns: [
          text('Ускладнення', 'Complication'),
          text('Зробити перерву', 'Pause'),
          text('Відмінити назавжди', 'Stop for good'),
        ],
        rows: [
          row(
            ['nivolumab'],
            ['Пневмоніт', 'Pneumonitis'],
            ['2 ступінь', 'Grade 2'],
            ['3–4 ступінь', 'Grade 3–4'],
          ),
          row(
            ['nivolumab'],
            ['Коліт', 'Colitis'],
            ['2–3 ступінь', 'Grade 2–3'],
            ['4 ступінь', 'Grade 4'],
          ),
          row(
            ['nivolumab'],
            ['Гепатит', 'Hepatitis'],
            [
              'АЛТ чи АСТ у 3–8 разів вище верхньої межі норми або білірубін у 1,5–3 рази',
              'ALT or AST 3–8 times the upper limit of normal, or bilirubin 1.5–3 times',
            ],
            [
              'АЛТ чи АСТ понад 8 разів або білірубін понад 3 рази',
              'ALT or AST above 8 times, or bilirubin above 3 times',
            ],
          ),
          row(
            ['nivolumab'],
            ['Нефрит', 'Nephritis'],
            ['Підвищення креатиніну 2–3 ступеня', 'Creatinine rise of grade 2–3'],
            ['4 ступінь', 'Grade 4'],
          ),
          row(
            ['nivolumab'],
            ['Міокардит', 'Myocarditis'],
            ['Не чекати', 'Do not wait'],
            ['2 ступінь і вище', 'Grade 2 or higher'],
          ),
          row(
            ['nivolumab'],
            ['Неврологічні', 'Neurological'],
            ['2 ступінь', 'Grade 2'],
            ['3–4 ступінь', 'Grade 3–4'],
          ),
          row(
            ['nivolumab'],
            ['Ендокринні', 'Endocrine'],
            ['3–4 ступінь: до стабілізації', 'Grade 3–4: until stable'],
            ['Залежно від тяжкості', 'Depending on severity'],
          ),
        ],
      },
      points: [
        point(
          'До початку й регулярно під час лікування перевіряйте АЛТ, АСТ, креатинін і гормони щитоподібної залози. За підозри на імунне ускладнення спершу виключіть інфекцію.',
          'Before the start and regularly during treatment check ALT, AST, creatinine and thyroid function. When an immune complication is suspected, rule out infection first.',
          'nivolumab',
        ),
        point(
          'Якщо потрібні кортикостероїди: преднізолон 1–2 мг/кг на добу до 1 ступеня чи менше, потім знижувати поступово щонайменше місяць. Гормональні порушення часто лікують замісною терапією без високих доз стероїдів.',
          'If corticosteroids are needed: prednisolone 1–2 mg/kg a day until grade 1 or less, then taper over at least a month. Endocrine problems are often treated with hormone replacement, without high-dose steroids.',
          'nivolumab',
        ),
        point(
          'Препарат відміняють назавжди, якщо за 12 тижнів не вдалося знизити преднізолон до 10 мг на добу.',
          'Stop the drug for good if prednisolone cannot be brought down to 10 mg a day within 12 weeks.',
          'nivolumab',
        ),
        point(
          'Після інгібітора PD-1 алогенна трансплантація небезпечніша: частіші тяжка реакція «трансплантат проти хазяїна» та венооклюзійна хвороба печінки. Попередьте трансплантаційний центр.',
          'After a PD-1 inhibitor an allogeneic transplant carries more risk: severe graft-versus-host disease and hepatic veno-occlusive disease. Tell the transplant centre.',
          'nivolumab',
        ),
      ],
    },
    {
      id: 'btk',
      title: text(
        'Інгібітори BTK: кровотеча, серце, тиск',
        'BTK inhibitors: bleeding, heart, blood pressure',
      ),
      points: [
        point(
          'Ібрутиніб найчастіше з цієї групи спричиняє фібриляцію передсердь. Акалабрутиніб і занубрутиніб роблять це рідше, але не виключають її.',
          'Ibrutinib causes atrial fibrillation most often in this class. Acalabrutinib and zanubrutinib do so less often, but the risk remains.',
          'btk-review',
        ),
        point(
          'Аритмія 3 ступеня на ібрутинібі: перерва, потім 280 мг на добу; за повторення відмінити. Аритмія 4 ступеня або серцева недостатність 3–4 ступеня: відмінити одразу. Дози наведено для хворих, що отримували 420 мг.',
          'Grade 3 arrhythmia on ibrutinib: pause, then 280 mg daily; stop if it recurs. Grade 4 arrhythmia or grade 3–4 heart failure: stop at once. The doses are for patients who took 420 mg.',
          'ibrutinib',
        ),
        point(
          'Міряйте тиск на кожному візиті: гіпертензія від ібрутинібу накопичується роками. Її лікують, а не чекають, поки мине.',
          'Measure blood pressure at every visit: hypertension on ibrutinib accumulates over the years. Treat it rather than wait for it to pass.',
          'ibrutinib',
          'btk-review',
        ),
        point(
          'Антикоагулянт чи антиагрегант разом з ібрутинібом підвищує ризик великої кровотечі. Перед операцією й після неї зважте перерву на 3–7 днів.',
          'An anticoagulant or antiplatelet drug with ibrutinib raises the risk of major bleeding. Around surgery consider a pause of 3–7 days before and after.',
          'ibrutinib',
        ),
      ],
    },
  ],
  links: [
    {
      label: text('Антикоагулянти при низьких тромбоцитах', 'Anticoagulants at low platelets'),
      to: '/guides/thrombosis',
    },
    { label: text('Невідкладні стани', 'Emergencies'), to: '/emergencies' },
  ],
  sources: [
    {
      id: 'bortezomib',
      name: 'Bortezomib, FDA label',
      url: `${DAILYMED}c6b620c6-f3d6-4ff3-b46a-50a66e6d41dd`,
      checkedOn: '2026-12-25',
    },
    {
      id: 'brentuximab',
      name: 'Adcetris (brentuximab vedotin), FDA label',
      url: `${DAILYMED}3904f8dd-1aef-3490-e48f-bd55f32ed67f`,
      checkedOn: '2026-12-25',
    },
    {
      id: 'polatuzumab',
      name: 'Polivy (polatuzumab vedotin), FDA label',
      url: `${DAILYMED}20a16ab2-f338-4abb-9dcd-254bd949a2bc`,
      checkedOn: '2026-12-25',
    },
    {
      id: 'thalidomide',
      name: 'Thalomid (thalidomide), FDA label',
      url: `${DAILYMED}2eda833b-1357-4ed4-a093-194524fcb061`,
      checkedOn: '2026-12-25',
    },
    {
      id: 'idelalisib',
      name: 'Zydelig (idelalisib), FDA label',
      url: `${DAILYMED}efbdafa9-d18c-4e85-b4a2-1e620fc74e50`,
      checkedOn: '2026-12-25',
    },
    {
      id: 'lenalidomide',
      name: 'Lenalidomide, FDA label',
      url: `${DAILYMED}9c414531-a3bf-455a-aca7-9e716f42099a`,
      checkedOn: '2026-12-25',
    },
    {
      id: 'mm38',
      name: 'Oxford NSSG, MM.38 Daratumumab, lenalidomide and dexamethasone',
      url: 'https://nssg.oxford-haematology.org.uk/myeloma/pdf-protocols/MM-38-dara-len-dex.pdf',
      checkedOn: '2026-12-25',
    },
    {
      id: 'nilotinib',
      name: 'Tasigna (nilotinib), FDA label',
      url: `${DAILYMED}6093952a-5248-45cb-ad17-33716a411146`,
      checkedOn: '2026-12-25',
    },
    {
      id: 'gilteritinib',
      name: 'Xospata (gilteritinib), FDA label',
      url: `${DAILYMED}b5ff59aa-9c0d-49a8-9053-1f179b482383`,
      checkedOn: '2026-12-25',
    },
    {
      id: 'ivosidenib',
      name: 'Tibsovo (ivosidenib), FDA label',
      url: `${DAILYMED}65d254c0-67ad-42c4-b972-ad463b755b2d`,
      checkedOn: '2026-12-25',
    },
    {
      id: 'arsenic',
      name: 'Arsenic trioxide, FDA label',
      url: `${DAILYMED}2cb52683-1e74-4831-a771-55a78536cfe5`,
      checkedOn: '2026-12-25',
    },
    {
      id: 'nivolumab',
      name: 'Opdivo (nivolumab), FDA label',
      url: `${DAILYMED}f570b9c4-6846-4de2-abfa-4d0a4ae4e394`,
      checkedOn: '2026-12-25',
    },
    {
      id: 'ibrutinib',
      name: 'Imbruvica (ibrutinib), FDA label',
      url: `${DAILYMED}0dfd0279-ff17-4ea9-89be-9803c71bab44`,
      checkedOn: '2026-12-25',
    },
    {
      id: 'btk-review',
      name: 'Cardiovascular toxicity of BTK inhibitors in chronic lymphocytic leukaemia, review, 2026',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13513160/',
      checkedOn: '2026-12-25',
    },
  ],
}

export default guide
