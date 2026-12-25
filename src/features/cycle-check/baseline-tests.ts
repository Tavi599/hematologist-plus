/**
 * What to do before the first dose, by the drugs of the course. The common list is that of the
 * Oxford protocols; what a single drug adds is taken from its label or its protocol, each line
 * with its source. The wording is ours.
 */
import type { Text2 } from '../irradiated/indications'

const t = (uk: string, en: string): Text2 => ({ uk, en })

export interface TestSource {
  name: string
  url: string
}

export interface BaselineTest {
  id: string
  /** The test itself, short enough to tick off. */
  test: Text2
  /** Why, and what to do with the result. */
  why: Text2
  sources: TestSource[]
}

interface DrugTest extends BaselineTest {
  /** Any of these among the main drugs of the course asks for the test. */
  drugIds: readonly string[]
}

const fda = (name: string, setid: string): TestSource => ({
  name: `FDA: ${name}`,
  url: `https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=${setid}`,
})
const NSSG = 'https://nssg.oxford-haematology.org.uk'
const lymphoma = (file: string): TestSource => ({
  name: `NSSG ${file.split('-').slice(0, 2).join('.')}`,
  url: `${NSSG}/lymphoma/documents/lymphoma-chemo-protocols/${file}.pdf`,
})
const myeloma = (file: string): TestSource => ({
  name: `NSSG ${file.split('-').slice(0, 2).join('.')}`,
  url: `${NSSG}/myeloma/pdf-protocols/${file}.pdf`,
})
const myeloid = (file: string): TestSource => ({
  name: `NSSG ${file.split('-').slice(0, 2).join('.')}`,
  url: `${NSSG}/myeloid/protocols/${file}.pdf`,
})
const R_CHOP = lymphoma('L-80-r-chop-21')
const VCD = myeloma('MM-12-cy-bor-dex')
const ASCO_HBV: TestSource = {
  name: 'ASCO 2020: hepatitis B screening',
  url: 'https://pubmed.ncbi.nlm.nih.gov/32716741/',
}

/** For every course of anticancer treatment. */
export const COMMON_TESTS: BaselineTest[] = [
  {
    id: 'virology',
    test: t(
      'HBsAg, антитіла до HBc (анти-HBc), антитіла до вірусу гепатиту C, ВІЛ',
      'HBsAg, anti-HBc, hepatitis C antibody, HIV',
    ),
    why: t(
      'Лікування може знову активувати гепатит B, навіть якщо хворий переніс його давно і HBsAg негативний. Тому потрібні обидва показники, а не лише HBsAg',
      'Treatment can reactivate hepatitis B even when it was long ago and HBsAg is negative. Both markers are needed, not HBsAg alone',
    ),
    sources: [R_CHOP, VCD, ASCO_HBV],
  },
  {
    id: 'bloods',
    test: t(
      'Загальний аналіз крові, креатинін, електроліти, кальцій, магній, білірубін, трансамінази, ЛДГ, сечова кислота',
      'Full blood count, creatinine, electrolytes, calcium, magnesium, bilirubin, transaminases, LDH, uric acid',
    ),
    why: t(
      'Вихідний рівень для корекції доз і оцінки ризику синдрому лізису пухлини',
      'The baseline for dose adjustment and the risk of tumour lysis syndrome',
    ),
    sources: [R_CHOP],
  },
  {
    id: 'group',
    test: t('Група крові, резус-фактор, скринінг антитіл', 'Blood group, Rh and antibody screen'),
    why: t(
      'Під час цитопенії може терміново знадобитися переливання',
      'A transfusion may be needed urgently once the counts fall',
    ),
    sources: [R_CHOP, VCD],
  },
  {
    id: 'pregnancy',
    test: t('Тест на вагітність, якщо вона можлива', 'A pregnancy test when pregnancy is possible'),
    why: t(
      'Перед першим циклом кожного нового курсу лікування',
      'Before cycle 1 of every new course of treatment',
    ),
    sources: [R_CHOP],
  },
  {
    id: 'fertility',
    test: t('Розмова про збереження фертильності', 'A talk about preserving fertility'),
    why: t(
      'Ризик безпліддя пояснюють до першого введення: потім заморозити сперму чи яйцеклітини може бути запізно',
      'The risk of infertility is explained before the first dose: afterwards it may be too late to freeze sperm or eggs',
    ),
    sources: [R_CHOP],
  },
  {
    id: 'heart-risk',
    test: t(
      'ЕКГ і артеріальний тиск; ЕхоКГ, якщо є хвороба серця або ризик ускладнень',
      'ECG and blood pressure; echocardiography with heart disease or a risk of complications',
    ),
    why: t(
      'Ризик підвищують гіпертензія, куріння й діабет',
      'Hypertension, smoking and diabetes raise the risk',
    ),
    sources: [R_CHOP],
  },
  {
    id: 'dental',
    test: t('Огляд стоматолога', 'A dental check'),
    why: t(
      'Джерела інфекції в роті краще усунути до нейтропенії',
      'Dental sources of infection are better dealt with before neutropenia',
    ),
    sources: [R_CHOP],
  },
]

export const DRUG_TESTS: DrugTest[] = [
  {
    id: 'steroid',
    drugIds: ['dexamethasone', 'prednisolone', 'methylprednisolone'],
    test: t('Глюкоза крові й HbA1c', 'Blood glucose and HbA1c'),
    why: t(
      'Глюкокортикоїд схеми підвищує глюкозу; далі її перевіряють перед кожним циклом',
      'The steroid of the course raises glucose; it is checked again before every cycle',
    ),
    sources: [R_CHOP],
  },
  {
    id: 'anti-cd20',
    drugIds: ['rituximab', 'obinutuzumab'],
    test: t(
      'Результат HBsAg і анти-HBc має бути на руках до першої інфузії',
      'HBsAg and anti-HBc results in hand before the first infusion',
    ),
    why: t(
      'Описано блискавичний гепатит і смерті від реактивації. За позитивного результату потрібні противірусна профілактика й порада інфекціоніста чи гепатолога',
      'Fulminant hepatitis and deaths from reactivation are described. A positive result calls for antiviral prophylaxis and the advice of a hepatitis specialist',
    ),
    sources: [
      fda('RUXIENCE (rituximab), 2, 5.3', 'f941fc61-f7a3-4e4a-ab7c-87c1667fa05b'),
      fda('GAZYVA (obinutuzumab), 5.1', 'df12ceb2-5b4b-4ab5-a317-2a36bf2a3cda'),
      ASCO_HBV,
    ],
  },
  {
    id: 'anthracycline',
    drugIds: [
      'doxorubicin',
      'doxorubicin-liposomal',
      'daunorubicin',
      'daunorubicin-cytarabine-liposome',
      'idarubicin',
      'epirubicin',
      'mitoxantrone',
    ],
    test: t(
      'ЕхоКГ із фракцією викиду лівого шлуночка; порахувати попередні антрацикліни',
      'Echocardiography with the ejection fraction; add up earlier anthracyclines',
    ),
    why: t(
      'Інструкції FDA радять оцінити функцію серця всім; оксфордський протокол R-CHOP робить ЕхоКГ лише за хвороби серця чи чинників ризику. Накопичену дозу рахує калькулятор у розділі «Шкали»',
      'The FDA labels assess the heart in everyone; the Oxford R-CHOP protocol does so only with heart disease or risk factors. The cumulative dose has a calculator among the scores',
    ),
    sources: [
      fda('ADRIAMYCIN (doxorubicin), 5.1', '0f153c1e-efce-4276-8273-d9e4c8455d16'),
      fda('IDAMYCIN PFS (idarubicin), 5.1', '0a5a6d93-cc1e-4d7f-8da1-446c134503b3'),
      fda('Mitoxantrone', 'fcb8ef8a-f770-4416-8fc5-fa01d98c8eee'),
      R_CHOP,
    ],
  },
  {
    id: 'bleomycin',
    drugIds: ['bleomycin'],
    test: t(
      'Функція зовнішнього дихання, якщо були хвороби легень або хворий багато курить',
      'Pulmonary function tests after lung disease or with heavy smoking',
    ),
    why: t(
      'Блеоміцин може спричинити фіброз легень. Інструкція FDA радить під час лікування рентгенографію грудної клітки кожні 1–2 тижні',
      'Bleomycin can cause pulmonary fibrosis. The FDA label advises a chest X-ray every 1-2 weeks on treatment',
    ),
    sources: [lymphoma('L-8-abvd'), fda('Bleomycin', 'b5806c40-12ce-48e3-8abd-9f8997ef4428')],
  },
  {
    id: 'anti-cd38',
    drugIds: ['daratumumab', 'isatuximab'],
    test: t(
      'Скринінг антитіл і фенотип або генотип еритроцитів до першої дози; попередити службу крові',
      'Antibody screen and red-cell phenotype or genotype before the first dose; tell the blood bank',
    ),
    why: t(
      'Препарат робить непряму пробу Кумбса хибно позитивною, і підібрати сумісну кров буде важко',
      'The drug turns the indirect antiglobulin test falsely positive, so matching blood becomes hard',
    ),
    sources: [
      fda('DARZALEX FASPRO (daratumumab), 2.1, 5.7', '4bb241af-4299-4373-8762-2d6709515db0'),
      fda('SARCLISA (isatuximab), 5.5', '07730e8c-1340-4d30-8d71-e20f850db8da'),
    ],
  },
  {
    id: 'imid',
    drugIds: ['lenalidomide', 'pomalidomide', 'thalidomide'],
    test: t(
      'Два негативні тести на вагітність: за 10–14 днів і за 24 години до призначення',
      'Two negative pregnancy tests: 10-14 days and 24 hours before prescribing',
    ),
    why: t(
      'Препарат спричиняє вади розвитку плода. Далі тест щотижня протягом першого місяця, потім щомісяця. Також оцінити ризик тромбозу й призначити профілактику',
      'The drug causes birth defects. Then weekly tests in the first month and monthly after that. Also assess the risk of thrombosis and give prophylaxis',
    ),
    sources: [
      fda('Lenalidomide, boxed warning, 4, 5.1', '9c414531-a3bf-455a-aca7-9e716f42099a'),
      fda('Pomalidomide, 2.1', 'a0c16478-1a0c-4be0-be75-cb9e4543d71a'),
      fda('THALOMID (thalidomide), 5.1', '2eda833b-1357-4ed4-a093-194524fcb061'),
    ],
  },
  {
    id: 'bortezomib',
    drugIds: ['bortezomib'],
    test: t(
      'Огляд на полінейропатію; тиск лежачи і стоячи',
      'Examination for neuropathy; blood pressure lying and standing',
    ),
    why: t(
      'Описати вихідний стан у карті до першої дози: інакше потім не зрозуміти, що спричинив бортезоміб',
      'Write the baseline down before the first dose: later it is hard to tell what bortezomib caused',
    ),
    sources: [VCD],
  },
  {
    id: 'brentuximab',
    drugIds: ['brentuximab-vedotin'],
    test: t(
      'Огляд на полінейропатію; переконатися, що блеоміцин не призначено',
      'Examination for neuropathy; make sure bleomycin is not prescribed',
    ),
    why: t(
      'За нейропатії 2 ступеня й вище препарату зазвичай уникають. Разом із блеоміцином він протипоказаний через ураження легень',
      'It is generally avoided with neuropathy of grade 2 or higher. Together with bleomycin it is contraindicated for lung toxicity',
    ),
    sources: [
      lymphoma('L-9-brentuximab-vedotin'),
      fda('ADCETRIS (brentuximab vedotin), 4', '3904f8dd-1aef-3490-e48f-bd55f32ed67f'),
    ],
  },
  {
    id: 'carfilzomib',
    drugIds: ['carfilzomib'],
    test: t(
      'ЕхоКГ і ЕКГ усім; тиск лежачи і стоячи, гіпертензію взяти під контроль',
      'Echocardiography and ECG for everyone; blood pressure lying and standing, hypertension controlled',
    ),
    why: t(
      'Можливі серцева недостатність і гіпертонічний криз, частіше в людей віком понад 60 років',
      'Heart failure and hypertensive crisis are possible, more so above 60 years of age',
    ),
    sources: [
      myeloma('MM-39-carfilzomib-and-dexamethasone'),
      fda('KYPROLIS (carfilzomib), 5.1, 5.7', 'ea66eb30-e665-4693-99a1-a9d3b4bbe2d6'),
    ],
  },
  {
    id: 'cisplatin',
    drugIds: ['cisplatin'],
    test: t(
      'Аудіометрія; кліренс креатиніну, калій, магній',
      'Audiometry; creatinine clearance, potassium, magnesium',
    ),
    why: t(
      'Втрата слуху накопичується з дозами. Інструкція FDA радить аудіометрію до лікування і перед кожною дозою',
      'Hearing loss builds up with the doses. The FDA label asks for audiometry before treatment and before each dose',
    ),
    sources: [fda('Cisplatin', 'de6302d5-85f0-4116-a709-57826c2c84fe'), lymphoma('L-62-r-gdp')],
  },
  {
    id: 'ifosfamide',
    drugIds: ['ifosfamide'],
    test: t(
      'Загальний аналіз сечі; виключити перешкоду відтоку сечі й інфекцію сечових шляхів',
      'Urinalysis; rule out urinary obstruction and infection',
    ),
    why: t(
      'Аналіз сечі повторюють перед кожною дозою: еритроцити вказують на геморагічний цистит',
      'Urinalysis is repeated before every dose: red cells point to haemorrhagic cystitis',
    ),
    sources: [fda('Ifosfamide, 4, 5', 'c90ab05f-8fe5-437e-a1c0-8b11ef63291e')],
  },
  {
    id: 'arsenic',
    drugIds: ['arsenic-trioxide'],
    test: t(
      'ЕКГ з інтервалом QTc; калій понад 4 ммоль/л, магній понад 0,74 ммоль/л (1,8 мг/дл)',
      'ECG with QTc; potassium above 4 mmol/L, magnesium above 0.74 mmol/L (1.8 mg/dL)',
    ),
    why: t(
      'Подовження QT може спричинити смертельну аритмію. Електроліти виправляють до першої дози, інші препарати з такою дією за змоги скасовують',
      'A long QT can lead to a fatal arrhythmia. Correct the electrolytes first and stop other QT-prolonging drugs where possible',
    ),
    sources: [fda('Arsenic trioxide, boxed warning, 5', '2cb52683-1e74-4831-a771-55a78536cfe5')],
  },
  {
    id: 'qt',
    drugIds: ['gilteritinib', 'nilotinib', 'ivosidenib', 'quizartinib', 'inotuzumab-ozogamicin'],
    test: t('ЕКГ з інтервалом QTc, калій і магній', 'ECG with QTc, potassium and magnesium'),
    why: t(
      'Препарат подовжує QT. Нестачу калію чи магнію усувають до першої дози, ЕКГ повторюють за графіком інструкції',
      'The drug prolongs QT. Correct low potassium or magnesium first and repeat the ECG as the label schedules',
    ),
    sources: [
      fda('XOSPATA (gilteritinib), 2', 'b5ff59aa-9c0d-49a8-9053-1f179b482383'),
      fda('Nilotinib, 5', '98b197ea-bca4-427e-8737-97f70a3262bc'),
      fda('TIBSOVO (ivosidenib), 2', '65d254c0-67ad-42c4-b972-ad463b755b2d'),
      fda('VANFLYTA (quizartinib), 2.3, 5.1', '29cdbcfe-497d-4e78-bb7b-2d4acafe8e86'),
      fda('BESPONSA (inotuzumab ozogamicin), 5.5', 'cc7014b1-c775-411d-b374-8113248b4077'),
    ],
  },
  {
    id: 'gemtuzumab',
    drugIds: ['gemtuzumab-ozogamicin'],
    test: t(
      'Лейкоцити нижче 30 ×10⁹/л; ЕКГ і електроліти, якщо є ризик подовження QT',
      'White cells below 30 ×10⁹/L; ECG and electrolytes with a risk of QT prolongation',
    ),
    why: t(
      'За вищого лейкоцитозу спершу зменшують кількість клітин: інакше зростає ризик лізису пухлини',
      'With more white cells, bring them down first: otherwise the risk of tumour lysis rises',
    ),
    sources: [
      fda('MYLOTARG (gemtuzumab ozogamicin), 2.1, 5', '32fd2bb2-1cfa-4250-feb8-d7956c794e05'),
    ],
  },
  {
    id: 'inotuzumab-liver',
    drugIds: ['inotuzumab-ozogamicin'],
    test: t(
      'Білірубін і трансамінази; оцінити ризик венооклюзійної хвороби печінки',
      'Bilirubin and transaminases; assess the risk of hepatic veno-occlusive disease',
    ),
    why: t(
      'Перед кожною дозою білірубін має бути не вищим за 1,5 верхньої межі норми, АСТ і АЛТ не вищими за 2,5',
      'Before every dose bilirubin must be at most 1.5 times and AST/ALT at most 2.5 times the upper limit of normal',
    ),
    sources: [
      fda('BESPONSA (inotuzumab ozogamicin), 2, 5.1', 'cc7014b1-c775-411d-b374-8113248b4077'),
      myeloid('ML-82-inotuzumab-ozogamicin'),
    ],
  },
  {
    id: 'ibrutinib',
    drugIds: ['ibrutinib'],
    test: t(
      'Розпитати про аритмії й хвороби серця, оцінити функцію серця; ЕКГ і тиск',
      'Ask about arrhythmia and heart disease, assess cardiac function; ECG and blood pressure',
    ),
    why: t(
      'Можливі фібриляція передсердь, гіпертензія і раптова серцева смерть. Також перевірити антикоагулянти й антиагреганти через ризик кровотечі',
      'Atrial fibrillation, hypertension and sudden cardiac death are possible. Also check for anticoagulants and antiplatelets because of bleeding',
    ),
    sources: [
      fda('IMBRUVICA (ibrutinib), 5', '0dfd0279-ff17-4ea9-89be-9803c71bab44'),
      lymphoma('L-38-ibrutinib'),
    ],
  },
  {
    id: 'venetoclax',
    drugIds: ['venetoclax'],
    test: t(
      'Калій, сечова кислота, фосфор, кальцій, креатинін; оцінити розмір лімфовузлів на КТ',
      'Potassium, uric acid, phosphate, calcium, creatinine; node size on CT',
    ),
    why: t(
      'Від кількості пухлини і функції нирок залежить ризик синдрому лізису. Відхилення виправляють до першої дози. Перед венетоклаксом із азацитидином лейкоцитів має бути не більше 25 ×10⁹/л. Перевірити протигрибкові азоли: вони змінюють дозу',
      'The tumour burden and the kidneys set the risk of tumour lysis. Correct abnormal values first. Before venetoclax with azacitidine the white cells should be at most 25 ×10⁹/L. Check for azole antifungals: they change the dose',
    ),
    sources: [
      fda('VENCLEXTA (venetoclax), 2, 5.1', 'b118a40d-6b56-cee3-10f6-ded821a97018'),
      myeloid('ML-84-azacitidine-and-venetoclax-covid-19'),
    ],
  },
  {
    id: 'pd-1',
    drugIds: ['nivolumab', 'pembrolizumab'],
    test: t(
      'ТТГ, вільний Т4, трансамінази, креатинін; розпитати про автоімунні хвороби',
      'TSH, free T4, transaminases, creatinine; ask about autoimmune disease',
    ),
    why: t(
      'Вихідний рівень потрібен, щоб вчасно розпізнати імунні ускладнення',
      'The baseline is needed to recognise immune-related toxicity in time',
    ),
    sources: [
      fda('OPDIVO (nivolumab), 5.1', 'f570b9c4-6846-4de2-abfa-4d0a4ae4e394'),
      fda('KEYTRUDA QLEX (pembrolizumab), 5.1', '097d166f-b73b-41d3-9b37-7653cd2a0c41'),
    ],
  },
  {
    id: 'teclistamab',
    drugIds: ['teclistamab'],
    test: t('Рівень IgG', 'IgG level'),
    why: t(
      'Під час лікування IgG підтримують на рівні понад 4 г/л, за потреби вводячи імуноглобулін',
      'On treatment IgG is kept above 4 g/L, with immunoglobulin as needed',
    ),
    sources: [fda('TECVAYLI (teclistamab), 5.5', '54e0f974-ccee-44ea-9254-40e9883cee1e')],
  },
  {
    id: 'asparaginase',
    drugIds: ['pegaspargase', 'calaspargase-pegol', 'asparaginase-erwinia-recombinant'],
    test: t(
      'Розпитати про тромбоз, панкреатит, кровотечу й алергію на аспарагіназу; білірубін і трансамінази',
      'Ask about thrombosis, pancreatitis, bleeding and allergy with asparaginase; bilirubin and transaminases',
    ),
    why: t(
      'Тяжкі ускладнення під час попередніх курсів аспарагінази є протипоказанням',
      'Serious events on earlier asparaginase are a contraindication',
    ),
    sources: [
      fda('ONCASPAR (pegaspargase), 4', 'ac7b6a6f-6ddb-48c6-8088-d8a8e3fea6ce'),
      fda('ASPARLAS (calaspargase pegol), 5.5', '6585bd0d-bd78-4341-9e87-0f7664821f05'),
    ],
  },
  {
    id: 'mercaptopurine',
    drugIds: ['mercaptopurine'],
    test: t('Генотип TPMT і NUDT15', 'TPMT and NUDT15 genotype'),
    why: t(
      'За нестачі ферменту звичайна доза спричиняє тяжку цитопенію. Оксфордський протокол визначає генотип наперед; інструкція FDA радить розглянути це, якщо цитопенія тяжка або повторюється',
      'With low enzyme activity the usual dose causes severe cytopenia. The Oxford protocol tests beforehand; the FDA label advises considering it after severe or repeated cytopenia',
    ),
    sources: [
      myeloid('ML-45-all-consolidation'),
      fda('Mercaptopurine, 2.2, 5.1', '0a366cf3-91f0-4aa4-8f34-a7a27cad8f15'),
    ],
  },
  {
    id: 'ponatinib',
    drugIds: ['ponatinib'],
    test: t(
      'Артеріальний тиск, огляд офтальмолога, ліпаза, трансамінази; чинники ризику тромбозу артерій',
      'Blood pressure, eye examination, lipase, transaminases; risk factors for arterial occlusion',
    ),
    why: t(
      'Інфаркт, інсульт і закупорка артерій траплялися й у людей до 50 років без чинників ризику',
      'Heart attack, stroke and arterial occlusion also happened below 50 years of age without risk factors',
    ),
    sources: [fda('ICLUSIG (ponatinib), 5', '16d804b6-4957-43ee-b18c-3b36ec37c5ac')],
  },
  {
    id: 'dasatinib',
    drugIds: ['dasatinib'],
    test: t(
      'Задишка, хвороби серця й легень в анамнезі; калій і магній',
      'Breathlessness, heart and lung disease in the history; potassium and magnesium',
    ),
    why: t(
      'Можливі плевральний випіт і легенева гіпертензія',
      'Pleural effusion and pulmonary hypertension are possible',
    ),
    sources: [fda('SPRYCEL (dasatinib), 5', '4764f37b-c9e6-4ede-bcc2-8a03b7c521df')],
  },
  {
    id: 'bosutinib',
    drugIds: ['bosutinib'],
    test: t('Креатинін і розрахункова ШКФ', 'Creatinine and estimated GFR'),
    why: t(
      'Препарат може знижувати функцію нирок; її контролюють і під час лікування',
      'The drug can lower kidney function; it is followed on treatment too',
    ),
    sources: [fda('BOSULIF (bosutinib), 5.6', 'adc84ad5-a04d-4fee-9ba8-91f7abd928e3')],
  },
  {
    id: 'cladribine',
    drugIds: ['cladribine'],
    test: t('Кліренс креатиніну', 'Creatinine clearance'),
    why: t(
      'Інструкція FDA не радить кладрибін за кліренсу нижче 60 мл/хв',
      'The FDA label does not recommend cladribine below 60 mL/min',
    ),
    sources: [fda('Cladribine, 8.6', 'e0b363cb-db83-44d6-89d0-1f7176be7459')],
  },
  {
    id: 'fludarabine',
    drugIds: ['fludarabine'],
    test: t(
      'Пряма проба Кумбса; кліренс креатиніну',
      'Direct antiglobulin test; creatinine clearance',
    ),
    why: t(
      'Препарат може спричинити смертельну автоімунну гемолітичну анемію, а виводять його нирки. Компоненти крові мають бути опромінені',
      'The drug can cause fatal autoimmune haemolytic anaemia and is cleared by the kidneys. Blood components should be irradiated',
    ),
    sources: [fda('Fludarabine', 'cf5255cc-91fd-4132-973b-764dba142eae')],
  },
  {
    id: 'selinexor',
    drugIds: ['selinexor'],
    test: t('Натрій, маса тіла, стан харчування', 'Sodium, body weight, nutritional state'),
    why: t(
      'Часто бувають гіпонатріємія, нудота і втрата ваги; у перші 3 місяці перевіряти частіше',
      'Low sodium, nausea and weight loss are common; check more often in the first 3 months',
    ),
    sources: [fda('XPOVIO (selinexor), 2, 5', 'f6dd2682-75a6-4863-90a8-a3197f6f78a8')],
  },
  {
    id: 'romidepsin',
    drugIds: ['romidepsin'],
    test: t('Калій і магній у межах норми', 'Potassium and magnesium within the normal range'),
    why: t(
      'Перевіряти перед кожним введенням через ризик аритмії',
      'Checked before every infusion because of arrhythmia',
    ),
    sources: [fda('Romidepsin, 5.3', '73a2028d-6735-4cd4-b63d-d072df9927a1')],
  },
]

/** Only at high doses: a course with intrathecal or weekly methotrexate does not need it. */
export const HIGH_DOSE_METHOTREXATE_TEST: BaselineTest = {
  id: 'hd-methotrexate',
  test: t(
    'Кліренс креатиніну; виключити плевральний випіт і асцит; переглянути ліки',
    'Creatinine clearance; rule out pleural effusion and ascites; review the medicines',
  ),
  why: t(
    'Рідина в порожнинах і хворі нирки затримують метотрексат. За кліренсу нижче 80 мл/хв дозу обговорюють окремо. Ко-тримоксазол, пеніциліни, нестероїдні протизапальні та інгібітори протонної помпи скасувати наперед',
    'Fluid in the cavities and poor kidneys hold methotrexate back. Below 80 mL/min the dose is discussed separately. Stop co-trimoxazole, penicillins, NSAIDs and proton pump inhibitors in advance',
  ),
  sources: [
    lymphoma('L-13-high-dose-methotrexate-high-grade-nhl-cns-prophylaxis'),
    lymphoma('L-49-r-codox-m-r-ivac'),
  ],
}
/** Methotrexate from this dose, mg/m², counts as high: it needs calcium folinate rescue. */
const HIGH_DOSE_METHOTREXATE = 500

/** Drugs that make a course one of anticancer treatment; without any, nothing is listed. */
const ANTICANCER = new Set([
  ...DRUG_TESTS.filter((entry) => entry.id !== 'steroid').flatMap((entry) => entry.drugIds),
  ...['acalabrutinib', 'alemtuzumab', 'azacitidine', 'belinostat', 'bendamustine', 'blinatumomab'],
  ...['busulfan', 'carboplatin', 'carmustine', 'chlorambucil', 'clofarabine', 'cyclophosphamide'],
  ...['cytarabine', 'dacarbazine', 'decitabine', 'decitabine-cedazuridine', 'duvelisib'],
  ...['elotuzumab', 'elranatamab', 'epcoritamab', 'etoposide', 'gemcitabine', 'glofitamab'],
  ...['ixazomib', 'loncastuximab-tesirine', 'melphalan', 'methotrexate', 'midostaurin'],
  ...['mogamulizumab', 'mosunetuzumab', 'nelarabine', 'oxaliplatin', 'pentostatin'],
  ...['pirtobrutinib', 'polatuzumab-vedotin', 'procarbazine', 'tafasitamab', 'talquetamab'],
  ...['thioguanine', 'tislelizumab', 'venetoclax', 'vinblastine', 'vincristine', 'vinorelbine'],
  ...['zanubrutinib'],
])

export interface CourseDose {
  drugId: string
  route: string
  doseValue: number | null
  doseUnit: string
}

/** The tests of a course: what its drugs add first, then the list every course has. */
export function baselineTests(main: readonly CourseDose[]): {
  byDrug: BaselineTest[]
  common: BaselineTest[]
} {
  const ids = new Set(main.map((dose) => dose.drugId))
  if (![...ids].some((id) => ANTICANCER.has(id))) return { byDrug: [], common: [] }
  const byDrug: BaselineTest[] = DRUG_TESTS.filter((entry) =>
    entry.drugIds.some((id) => ids.has(id)),
  )
  const highDose = main.some(
    (dose) =>
      dose.drugId === 'methotrexate' &&
      dose.route.startsWith('iv') &&
      dose.doseUnit === 'mg_m2' &&
      (dose.doseValue ?? 0) >= HIGH_DOSE_METHOTREXATE,
  )
  return {
    byDrug: highDose ? [HIGH_DOSE_METHOTREXATE_TEST, ...byDrug] : byDrug,
    common: COMMON_TESTS,
  }
}
