import { routes } from '../../../app/routes'
import { text, type Emergency, type Point } from '../types'

const CHECKED = '2026-12-22'

const point = (uk: string, en: string, sources: string[], grade?: string): Point => ({
  text: text(uk, en),
  sources,
  ...(grade !== undefined && { grade }),
})

/**
 * Anaphylaxis and ordinary infusion reactions to cancer drugs in adults. Reactions to blood
 * components and the cytokine release syndrome of T-cell engagers and CAR-T are other pages and get
 * one point here.
 */
const entry: Emergency = {
  id: 'anaphylaxis-infusion-reactions',
  group: 'therapy',
  title: text(
    'Анафілаксія та інфузійні реакції на протипухлинні препарати',
    'Anaphylaxis and infusion reactions to cancer drugs',
  ),
  summary: text(
    'Анафілаксія може зупинити серце за кілька хвилин, а рятує від неї адреналін у м’яз стегна. Його вводять за першої ж підозри, не чекаючи на аналізи й на дію інших ліків. Звичайна інфузійна реакція з ознобом і гарячкою трапляється значно частіше й минає, якщо зупинити крапельницю. Головне — одразу їх розрізнити, бо після анафілаксії той самий препарат просто повільніше вводити не можна.',
    'Anaphylaxis can stop the heart within minutes, and what saves the patient is adrenaline into the thigh muscle. It is given at the first suspicion, without waiting for tests or for other drugs to work. An ordinary infusion reaction with chills and fever is far commoner and settles once the drip is stopped. The main thing is to tell them apart at once, because after anaphylaxis the same drug must not simply be given more slowly.',
  ),
  keywords: [
    'анафілаксія',
    'анафілактичний шок',
    'алергія',
    'інфузійна реакція',
    'реакція на введення',
    'адреналін',
    'епінефрин',
    'глюкагон',
    'бронхоспазм',
    'набряк Квінке',
    'кропив’янка',
    'триптаза',
    'десенсибілізація',
    'премедикація',
    'ритуксимаб',
    'обінутузумаб',
    'даратумумаб',
    'брентуксимаб',
    'аспарагіназа',
    'карбоплатин',
    'паклітаксел',
    'етопозид',
    'блеоміцин',
    'anaphylaxis',
    'infusion reaction',
    'infusion-related reaction',
    'IRR',
    'hypersensitivity',
    'adrenaline',
    'epinephrine',
    'glucagon',
    'tryptase',
    'desensitisation',
    'premedication',
    'rituximab',
    'daratumumab',
    'asparaginase',
  ],
  suspect: [
    point(
      'Анафілаксія — це раптове порушення прохідності дихальних шляхів, дихання або кровообігу. Під час введення препарату на неї вказують кропив’янка, повторюваний кашель, свистяче дихання, стискання в горлі, зміна голосу, падіння тиску.',
      'Anaphylaxis is a sudden problem with the airway, breathing or circulation. During an infusion it is suggested by urticaria, repeated coughing, wheeze, throat tightness, a changed voice, falling blood pressure.',
      ['rcuk', 'utd-chemo'],
    ),
    point(
      'Шкіра може бути чистою: у 10–20 % хворих з анафілаксією висипу немає. Тому раптове падіння тиску або бронхоспазм під час введення лікуйте як анафілаксію й без кропив’янки.',
      'The skin may be clear: 10–20% of patients with anaphylaxis have no rash. So a sudden fall in blood pressure or bronchospasm during an infusion is treated as anaphylaxis even without urticaria.',
      ['utd-anaph', 'rcuk', 'wao'],
    ),
    point(
      'Роздягніть хворого й огляньте шию, тулуб, живіт і пахви: кропив’янку під одягом легко пропустити. Навіть кілька пухирів разом із легким свистячим диханням — це вже анафілаксія.',
      'Undress the patient and look at the neck, trunk, abdomen and armpits: urticaria under clothing is easily missed. Even a few weals together with a mild wheeze are already anaphylaxis.',
      ['utd-chemo'],
    ),
    point(
      'Прислухайтеся до скарг. Дивне самопочуття, раптовий позив до сечовипускання чи дефекації інколи з’являються ще до падіння тиску.',
      'Listen to the complaints. Feeling odd, or a sudden urge to pass urine or stool, sometimes comes before the blood pressure falls.',
      ['esmo'],
    ),
    point(
      'Гарячка, озноб і сильний біль у м’язах для анафілаксії не характерні. Без кропив’янки, задишки й падіння тиску вони вказують на звичайну інфузійну реакцію.',
      'Fever, chills and marked muscle pain are not typical of anaphylaxis. Without urticaria, breathlessness and a fall in blood pressure they point to an ordinary infusion reaction.',
      ['utd-chemo'],
    ),
    point(
      'Моноклональні антитіла (ритуксимаб, обінутузумаб, даратумумаб) найчастіше дають реакцію під час першого введення, здебільшого через 30 хвилин – 2 години від початку, але можливо й до 24 годин.',
      'Monoclonal antibodies (rituximab, obinutuzumab, daratumumab) mostly cause a reaction at the first infusion, usually 30 minutes to 2 hours after the start, but possibly up to 24 hours.',
      ['utd-mab'],
    ),
    point(
      'Паклітаксел і доцетаксел дають реакцію в перші 10–15 хвилин першого або другого введення, етопозид — також за лічені хвилини.',
      'Paclitaxel and docetaxel react within the first 10–15 minutes of the first or second infusion; etoposide also reacts within minutes.',
      ['utd-chemo'],
    ),
    point(
      'Препарати платини, навпаки, стають небезпечними після багатьох курсів, зазвичай після шостого-сьомого. Свербіж долонь і підошов може бути першою ознакою.',
      'Platinum drugs, on the contrary, become dangerous after many courses, usually after the sixth or seventh. Itching of the palms and soles can be the first sign.',
      ['utd-chemo'],
    ),
    point(
      'Аспарагіназа найчастіше спричиняє алергію на другій – четвертій дозі, за хвилини або години після введення.',
      'Asparaginase most often causes allergy at the second to fourth dose, minutes or hours after it is given.',
      ['utd-chemo'],
    ),
    point(
      'Блеоміцин часто дає гарячку, яка минає сама. Проте приблизно в 1 % хворих, переважно з лімфомою, розвивається тяжка реакція: дуже висока температура, рясний піт, свистяче дихання, сплутаність свідомості, падіння тиску, припинення сечовиділення. Вона виникає після першої або другої дози, інколи через години чи дні.',
      'Bleomycin often causes a fever that passes by itself. But about 1% of patients, mostly with lymphoma, develop a severe reaction: very high temperature, drenching sweat, wheeze, confusion, low blood pressure, no urine. It follows the first or second dose, sometimes after hours or days.',
      ['utd-chemo'],
    ),
    point(
      'Якщо реакція почалася під час переливання крові або після блінатумомабу, іншого біспецифічного антитіла чи CAR-T, думайте передусім про гостру трансфузійну реакцію або синдром вивільнення цитокінів: їх лікують інакше. Проте за ознак анафілаксії адреналін вводять так само негайно.',
      'If the reaction starts during a blood transfusion, or after blinatumomab, another bispecific antibody or CAR-T, think first of an acute transfusion reaction or cytokine release syndrome: they are treated differently. With signs of anaphylaxis, however, adrenaline is given just as promptly.',
      ['utd-mab', 'rcuk'],
    ),
  ],
  criteria: [
    point(
      'Анафілаксія ймовірна, якщо за хвилини або кілька годин раптово уражені шкіра чи слизові (кропив’янка, почервоніння, набряк губ або язика) і водночас є щось одне: порушення дихання, падіння тиску або непритомність, сильний біль у животі чи повторне блювання.',
      'Anaphylaxis is likely when, within minutes to a few hours, the skin or mucosa is suddenly involved (urticaria, flushing, swelling of the lips or tongue) together with any one of: trouble breathing, low blood pressure or collapse, severe abdominal pain or repeated vomiting.',
      ['wao'],
    ),
    point(
      'Анафілаксія ймовірна й без висипу, якщо невдовзі після введення препарату, на який у хворого відома або дуже ймовірна алергія, раптово впав тиск, виник бронхоспазм або набряк гортані.',
      'Anaphylaxis is likely even without a rash when, soon after a drug to which the patient has a known or very probable allergy, the blood pressure suddenly falls or bronchospasm or laryngeal swelling appears.',
      ['wao'],
    ),
    point(
      'Низьким вважають систолічний тиск, менший ніж 90 мм рт. ст., або нижчий за звичний для хворого більш як на 30 %.',
      'Low blood pressure means a systolic pressure below 90 mmHg, or a fall of more than 30% from the patient’s usual value.',
      ['utd-mab'],
    ),
    point(
      'Критерії потрібні для запису в історії хвороби, а не для дозволу на лікування. Якщо підозрюєте анафілаксію, а критерії ще не виконані, адреналін однаково вводьте.',
      'The criteria are for the record, not for permission to treat. If you suspect anaphylaxis and the criteria are not yet met, give adrenaline all the same.',
      ['utd-anaph', 'rcuk'],
    ),
    point(
      'Ступені звичайної інфузійної реакції за шкалою CTCAE 6.0. Перший: легка, минає сама, крапельницю можна не зупиняти.',
      'Grades of an ordinary infusion reaction by CTCAE 6.0. Grade 1: mild and passing, the infusion need not be interrupted.',
      ['utd-mab'],
    ),
    point(
      'Другий ступінь: введення треба призупинити, але ліки швидко допомагають, а профілактичні препарати потрібні не довше ніж добу.',
      'Grade 2: the infusion has to be paused, but symptomatic drugs help quickly and preventive drugs are needed for no more than 24 hours.',
      ['utd-mab'],
    ),
    point(
      'Третій ступінь: реакція затяжна, погано піддається лікуванню, повертається після поліпшення або потребує госпіталізації.',
      'Grade 3: the reaction is prolonged, responds poorly to treatment, returns after improvement or requires admission.',
      ['utd-mab'],
    ),
    point(
      'Четвертий ступінь: реакція загрожує життю й потребує невідкладного втручання. Анафілаксія за цією шкалою — щонайменше третій ступінь.',
      'Grade 4: the reaction threatens life and needs urgent intervention. Anaphylaxis counts as at least grade 3 on this scale.',
      ['utd-mab'],
    ),
  ],
  workup: [
    point(
      'Аналізи не мають затримувати адреналін: анафілаксію розпізнають за виглядом хворого, а не за лабораторією.',
      'Tests must not delay adrenaline: anaphylaxis is recognised from the patient, not from the laboratory.',
      ['rcuk', 'utd-anaph'],
    ),
    point(
      'Одразу під’єднайте монітор: електрокардіограма, тиск і насичення крові киснем безперервно.',
      'Connect the monitor at once: continuous electrocardiogram, blood pressure and oxygen saturation.',
      ['utd-anaph', 'rcuk'],
    ),
    point(
      'Триптаза крові показує, чи викинули вміст тучні клітини. Візьміть кров, щойно хворому надано допомогу, найкраще через 1–2 години від початку симптомів і не пізніше ніж через 4 години. Напишіть на пробірці час початку реакції та час забору.',
      'Serum tryptase shows whether mast cells have released their contents. Take blood once the patient has been treated, ideally 1–2 hours after the symptoms began and no later than 4 hours. Write the time of onset and of sampling on the tube.',
      ['rcuk'],
    ),
    point(
      'Другу пробу триптази візьміть не раніше ніж через 24 години після зникнення симптомів: це власна норма хворого. Реакцію тучних клітин підтверджує рівень, вищий за 1,2 × власна норма + 2 нг/мл. Наприклад, при нормі 5 нг/мл значущим буде рівень понад 8 нг/мл.',
      'Take a second tryptase sample at least 24 hours after the symptoms have gone: this is the patient’s own baseline. A level above 1.2 × baseline + 2 ng/mL confirms mast cell activation. With a baseline of 5 ng/mL, for example, a level above 8 ng/mL is significant.',
      ['rcuk', 'utd-chemo'],
    ),
    point(
      'Нормальна триптаза анафілаксії не виключає: вона буває нормальною більш ніж у третини хворих.',
      'A normal tryptase does not rule anaphylaxis out: it is normal in more than a third of patients.',
      ['wao', 'utd-chemo'],
    ),
    point(
      'Після тяжкої реакції на ритуксимаб у хворого з лімфомою перевірте аналізи на синдром лізису пухлини (калій, фосфат, кальцій, сечова кислота, креатинін, лактатдегідрогеназа) і зробіть рентген грудної клітки, щоб не пропустити інфільтрати в легенях.',
      'After a severe rituximab reaction in a patient with lymphoma, check for tumour lysis syndrome (potassium, phosphate, calcium, uric acid, creatinine, lactate dehydrogenase) and take a chest X-ray so as not to miss lung infiltrates.',
      ['mabthera'],
    ),
    point(
      'Запишіть в історію хвороби препарат, номер введення, швидкість, на якій почалася реакція, час, усі симптоми й ліки. Без цього алерголог і гематолог не зможуть вирішити, чи вводити препарат знову.',
      'Record the drug, the number of the infusion, the rate at which the reaction began, the time, every symptom and every drug given. Without this the allergist and haematologist cannot decide whether to give the drug again.',
      ['utd-chemo', 'rcuk'],
    ),
  ],
  algorithm: [
    {
      id: 'stop',
      title: text(
        'Зупиніть введення й оцініть хворого',
        'Stop the infusion and assess the patient',
      ),
      timing: text('Перша хвилина', 'First minute'),
      actions: [
        point(
          'Перекрийте крапельницю з препаратом. Венозний доступ не видаляйте: через нього вводитимете рідину й ліки.',
          'Stop the drug infusion. Do not remove the venous line: you will need it for fluids and drugs.',
          ['esmo', 'utd-mab'],
          'ESMO V–C',
        ),
        point(
          'Покличте на допомогу й попросіть принести адреналін, кисень і набір для реанімації.',
          'Call for help and ask for adrenaline, oxygen and the resuscitation kit.',
          ['utd-anaph', 'rcuk'],
        ),
        point(
          'Послухайте голос і дихання, порахуйте пульс, виміряйте тиск і насичення киснем, перевірте свідомість, огляньте шкіру під одягом.',
          'Listen to the voice and the breathing, count the pulse, measure blood pressure and oxygen saturation, check consciousness, look at the skin under the clothes.',
          ['utd-anaph', 'utd-chemo', 'rcuk'],
        ),
      ],
      branches: [
        {
          condition: text(
            'Є порушення дихання, набряк язика чи горла, падіння тиску або просто підозра на анафілаксію',
            'Trouble breathing, swelling of the tongue or throat, low blood pressure, or simply a suspicion of anaphylaxis',
          ),
          actions: [
            point(
              'Вводьте адреналін негайно. Якщо вагаєтеся, теж вводьте: абсолютних протипоказань при анафілаксії немає.',
              'Give adrenaline at once. Give it even if in doubt: in anaphylaxis there are no absolute contraindications.',
              ['rcuk', 'utd-anaph'],
            ),
          ],
          next: 'adrenaline',
        },
        {
          condition: text(
            'Лише озноб, гарячка, нудота, біль голови або м’язів; дихання й тиск у нормі, кропив’янки немає',
            'Only chills, fever, nausea, headache or muscle pain; breathing and blood pressure normal, no urticaria',
          ),
          actions: [
            point(
              'Це звичайна інфузійна реакція. Не відходьте від хворого: спостерігайте, чи не з’являться ознаки анафілаксії.',
              'This is an ordinary infusion reaction. Stay with the patient and watch for signs of anaphylaxis.',
              ['utd-chemo', 'utd-mab'],
            ),
          ],
          next: 'ordinary',
        },
      ],
    },
    {
      id: 'adrenaline',
      title: text('Введіть адреналін у м’яз стегна', 'Give adrenaline into the thigh muscle'),
      timing: text('Негайно, за першої підозри', 'At once, on first suspicion'),
      actions: [
        point(
          'Наберіть 0,5 мл нерозведеного адреналіну 1 мг/мл: це 0,5 мг. В українській ампулі 1 мл міститься 1 мг адреналіну, тобто потрібна половина ампули.',
          'Draw up 0.5 mL of undiluted adrenaline 1 mg/mL: that is 0.5 mg. A Ukrainian 1 mL ampoule holds 1 mg of adrenaline, so half an ampoule is needed.',
          ['rcuk', 'utd-anaph', 'register'],
        ),
        point(
          'Уколіть у м’яз на передньо-зовнішній поверхні середини стегна. Не вводьте під шкіру й не вводьте цю дозу у вену.',
          'Inject into the muscle on the front outer side of the mid-thigh. Do not give it under the skin, and never give this dose into a vein.',
          ['rcuk', 'utd-anaph', 'wao'],
        ),
        point(
          'Хворому з масою до 50 кг доза становить 0,01 мг/кг. Приклад: 40 кг — 0,4 мг, тобто 0,4 мл. Більше ніж 0,5 мг за один раз не вводьте.',
          'In a patient of 50 kg or less the dose is 0.01 mg/kg. Example: 40 kg needs 0.4 mg, that is 0.4 mL. Never give more than 0.5 mg at a time.',
          ['utd-anaph', 'wao', 'esmo'],
          'ESMO IV–B',
        ),
        point(
          'Засічіть час. Якщо через 5 хвилин дихання або тиск не поліпшилися, введіть таку саму дозу ще раз. Якщо хворому гіршає, не чекайте й цих 5 хвилин.',
          'Note the time. If breathing or blood pressure has not improved after 5 minutes, give the same dose again. If the patient is getting worse, do not wait even those 5 minutes.',
          ['rcuk', 'utd-anaph'],
        ),
      ],
    },
    {
      id: 'support',
      title: text(
        'Покладіть хворого, дайте кисень і рідину',
        'Lay the patient down, give oxygen and fluid',
      ),
      timing: text('Одразу після адреналіну', 'Straight after adrenaline'),
      actions: [
        point(
          'Покладіть хворого на спину й підніміть ноги. Не дозволяйте вставати чи сідати: при низькому тиску серце може зупинитися за лічені секунди. Вагітну покладіть на лівий бік.',
          'Lay the patient flat with the legs raised. Do not let them stand or sit up: with low blood pressure the heart can stop within seconds. Lay a pregnant patient on the left side.',
          ['utd-anaph', 'rcuk'],
        ),
        point(
          'Якщо хворому насамперед важко дихати, дозвольте сидіти з витягнутими ногами. Непритомного, який дихає, поверніть на бік.',
          'If the main problem is breathing, let the patient sit with the legs stretched out. Turn an unconscious patient who is breathing onto the side.',
          ['rcuk', 'esmo'],
        ),
        point(
          'Дайте кисень 15 л/хв через маску з мішком. Коли насичення стане надійно вимірюватися, тримайте його в межах 94–98 %, а при ризику затримки вуглекислоти — 88–92 %.',
          'Give oxygen 15 L/min through a non-rebreather mask. Once the saturation reads reliably, keep it at 94–98%, or at 88–92% if carbon dioxide retention is a risk.',
          ['utd-anaph', 'rcuk'],
        ),
        point(
          'Поставте другий венозний катетер великого діаметра. При низькому тиску швидко влийте 500–1000 мл 0,9 % натрію хлориду або іншого кристалоїду без глюкози, оцініть ефект і за потреби повторіть. За хвилини із судин може вийти до третини об’єму крові, тому часто потрібно 1–2 л, а інколи значно більше.',
          'Place a second wide-bore cannula. If the blood pressure is low, run in 500–1000 mL of 0.9% sodium chloride or another glucose-free crystalloid quickly, reassess and repeat as needed. Up to a third of the intravascular volume can leave the vessels within minutes, so 1–2 L is often needed and sometimes far more.',
          ['rcuk', 'utd-anaph'],
        ),
        point(
          'Під час вливання слухайте легені, особливо в хворого із серцевою або нирковою недостатністю: рідини може стати забагато.',
          'Listen to the lungs while the fluid runs, above all in a patient with heart or kidney failure: it can become too much.',
          ['utd-anaph'],
        ),
      ],
      branches: [
        {
          condition: text(
            'Хрипкий голос, гучний вдих, набряк язика чи горла',
            'Hoarse voice, noisy breathing in, swelling of the tongue or throat',
          ),
          actions: [
            point(
              'Терміново викличте анестезіолога. Інтубувати має найдосвідченіший: набряк швидко наростає, і потім ввести трубку може не вдатися. Готуйтеся й до розтину перснещитоподібної зв’язки.',
              'Call the anaesthetist urgently. The most experienced person should intubate: the swelling grows fast and later a tube may not pass. Be ready for a cricothyrotomy too.',
              ['utd-anaph'],
            ),
          ],
          next: 'refractory',
        },
        {
          condition: text(
            'Свистяче дихання не минає після адреналіну',
            'Wheeze persists after adrenaline',
          ),
          actions: [
            point(
              'Дайте вдихати сальбутамол 2,5–5 мг через небулайзер, за потреби повторіть. Він розширює бронхи, але не зменшує набряк горла й не піднімає тиск, тому адреналіну не замінює.',
              'Give salbutamol 2.5–5 mg by nebuliser and repeat if needed. It opens the bronchi but neither reduces throat swelling nor raises blood pressure, so it does not replace adrenaline.',
              ['utd-anaph'],
            ),
          ],
        },
        {
          condition: text(
            'Немає поліпшення після двох доз адреналіну в м’яз',
            'No improvement after two intramuscular doses of adrenaline',
          ),
          actions: [
            point(
              'Викличте реанімаційну бригаду й готуйте адреналін для безперервного введення у вену. Доки його немає, далі вводьте 0,5 мг у м’яз кожні 5 хвилин.',
              'Call the intensive care team and prepare an intravenous adrenaline infusion. Until it is running, go on giving 0.5 mg into the muscle every 5 minutes.',
              ['rcuk'],
            ),
          ],
          next: 'refractory',
        },
        {
          condition: text('Стан поліпшився', 'The patient has improved'),
          actions: [
            point(
              'Залиште хворого лежати під монітором: погіршення може повторитися.',
              'Keep the patient lying down on the monitor: deterioration can recur.',
              ['rcuk', 'utd-anaph'],
            ),
          ],
          next: 'after',
        },
      ],
    },
    {
      id: 'refractory',
      title: text(
        'Якщо дві дози не допомогли, вводьте адреналін у вену крапельно',
        'If two doses fail, start an adrenaline infusion',
      ),
      timing: text('Через 5–10 хвилин без ефекту', 'After 5–10 minutes without effect'),
      actions: [
        point(
          'Розведіть 1 мг адреналіну (1 мл розчину 1 мг/мл) у 100 мл 0,9 % натрію хлориду: вийде 10 мкг/мл. Підпишіть флакон.',
          'Dilute 1 mg of adrenaline (1 mL of 1 mg/mL) in 100 mL of 0.9% sodium chloride: this makes 10 mcg/mL. Label the bag.',
          ['rcuk'],
        ),
        point(
          'Почніть насосом із 0,5 мл/кг/год, а при дуже низькому тиску або нестачі кисню — з 1 мл/кг/год. Приклад для 70 кг: 35 мл/год (приблизно 6 мкг/хв) або 70 мл/год (приблизно 12 мкг/хв).',
          'Start by pump at 0.5 mL/kg/h, or at 1 mL/kg/h if blood pressure or oxygen is very low. Example for 70 kg: 35 mL/h (about 6 mcg/min) or 70 mL/h (about 12 mcg/min).',
          ['rcuk'],
        ),
        point(
          'Ці мілілітри на годину правильні лише для розведення 1 мг у 100 мл. В інших джерелах розчин слабший у 2,5 або 10 разів, і швидкість там інша.',
          'These millilitres per hour are right only for 1 mg in 100 mL. Other sources use a solution 2.5 or 10 times weaker, with a different rate.',
          ['rcuk', 'utd-anaph'],
        ),
        point(
          'Вводьте окремою лінією у велику вену й не на тій руці, де манжета тонометра. Тиск вимірюйте щонайменше кожні 5 хвилин. Швидкість змінюйте за станом: повний ефект зміни видно через 5–10 хвилин.',
          'Use a separate line in a large vein, not on the arm with the blood pressure cuff. Measure blood pressure at least every 5 minutes. Adjust the rate to the patient: the full effect of a change shows after 5–10 minutes.',
          ['rcuk', 'utd-anaph'],
        ),
        point(
          'Тремтіння, частий пульс і блідість при нормальному або високому тиску означають, що адреналіну забагато. Зменште швидкість, а якщо ці прояви тяжкі, зупиніть насос.',
          'Tremor, a fast pulse and pallor with normal or high blood pressure mean too much adrenaline. Lower the rate, or stop the pump if these signs are severe.',
          ['rcuk'],
        ),
        point(
          'Не припиняйте вливати рідину: адреналін її не замінює, а хворий далі втрачає її із судин.',
          'Keep the fluid running: adrenaline does not replace it, and the patient goes on losing it from the vessels.',
          ['rcuk'],
        ),
      ],
      branches: [
        {
          condition: text(
            'Хворий приймає бета-блокатор, і адреналін не діє',
            'The patient takes a beta-blocker and adrenaline is not working',
          ),
          actions: [
            point(
              'Введіть глюкагон 1–5 мг у вену повільно, за 5 хвилин, а далі крапельно 5–15 мкг/хв. Він підсилює роботу серця в обхід заблокованих рецепторів. Часто викликає блювання, тому бережіть дихальні шляхи.',
              'Give glucagon 1–5 mg into a vein slowly, over 5 minutes, then infuse 5–15 mcg/min. It strengthens the heart by a route that bypasses the blocked receptors. It often causes vomiting, so protect the airway.',
              ['utd-anaph', 'esmo'],
            ),
          ],
        },
        {
          condition: text('Серце зупинилося', 'The heart has stopped'),
          actions: [
            point(
              'Негайно почніть непрямий масаж серця й далі дійте за протоколом реанімації. Адреналін тепер вводьте у вену або в кістку, а не в м’яз.',
              'Start chest compressions at once and follow the resuscitation protocol. Adrenaline now goes into a vein or bone, not into the muscle.',
              ['rcuk'],
            ),
          ],
        },
        {
          condition: text('Стан стабілізувався', 'The patient has stabilised'),
          actions: [
            point(
              'Через годину після зникнення всіх симптомів поступово, за 30 хвилин, зменште швидкість до нуля. Якщо симптоми повернуться, почніть введення знову.',
              'One hour after all symptoms have gone, bring the rate down to zero gradually over 30 minutes. If symptoms return, restart it.',
              ['rcuk'],
            ),
          ],
          next: 'after',
        },
      ],
    },
    {
      id: 'after',
      title: text(
        'Після анафілаксії спостерігайте й не поновлюйте введення',
        'After anaphylaxis observe, and do not restart the drug',
      ),
      timing: text('Від 2 до 24 годин', '2 to 24 hours'),
      actions: [
        point(
          'Не поновлюйте введення цього препарату, навіть якщо анафілаксія була легкою і вже минула. Повільніша швидкість і премедикація від неї не захищають.',
          'Do not restart this drug, even if the anaphylaxis was mild and has passed. A slower rate and premedication do not protect against it.',
          ['utd-chemo', 'utd-mab', 'esmo'],
          'ESMO V–B',
        ),
        point(
          'Візьміть кров на триптазу, якщо ще не взяли.',
          'Take blood for tryptase if you have not done so.',
          ['rcuk', 'utd-chemo'],
        ),
        point(
          'Антигістамінний препарат давайте лише тепер і лише від свербежу та кропив’янки. На тиск, набряк горла й бронхоспазм він не діє.',
          'Give an antihistamine only now, and only for itch and urticaria. It does nothing for blood pressure, throat swelling or bronchospasm.',
          ['rcuk', 'utd-anaph'],
        ),
        point(
          'Глюкокортикоїд не обов’язковий. Він доречний, якщо бронхоспазм тримається або знадобилося більше ніж дві дози адреналіну: метилпреднізолон 80–125 мг у вену. Повторної хвилі анафілаксії він надійно не відвертає.',
          'A glucocorticoid is not routine. It is reasonable if bronchospasm persists or more than two doses of adrenaline were needed: methylprednisolone 80–125 mg into a vein. It does not reliably prevent a second wave of anaphylaxis.',
          ['utd-anaph', 'rcuk'],
        ),
        point(
          'Приблизно в 5 % хворих симптоми повертаються, часто близько 12 годин по тому. Після двох доз адреналіну, або якщо симптоми колись уже поверталися, спостерігайте щонайменше 6 годин від зникнення симптомів. Відпустити вже через 2 години можна, лише якщо виконано всі умови: вистачило однієї дози, її ввели в перші 30 хвилин, стан добре поліпшився за 5–10 хвилин, симптоми минули повністю, а хворий має автоін’єктор адреналіну, вміє ним користуватися й удома буде не сам.',
          'In about 5% of patients the symptoms return, often around 12 hours later. After two doses of adrenaline, or if symptoms have ever returned before, observe for at least 6 hours from the time the symptoms went. Letting the patient go after only 2 hours is possible only if every condition is met: one dose was enough, it was given within the first 30 minutes, there was a good response in 5–10 minutes, the symptoms have gone completely, and the patient has an adrenaline autoinjector, can use it and will not be alone at home.',
          ['rcuk'],
        ),
        point(
          'Щонайменше 12 годин спостерігайте, якщо доз було більше ніж дві, дихання порушилося тяжко, у хворого тяжка астма, алерген може всмоктуватися далі, вже настала ніч або до невідкладної допомоги далеко. Після тяжкої реакції ESMO радить добу.',
          'Observe for at least 12 hours if more than two doses were needed, breathing was severely affected, the patient has severe asthma, the allergen may still be absorbed, it is already night, or emergency care is far away. After a severe reaction ESMO advises 24 hours.',
          ['rcuk', 'utd-anaph', 'esmo'],
          'ESMO V–C',
        ),
        point(
          'Перед випискою попросіть хворого встати й перевірте, чи не падає тиск. Поясніть, що симптоми можуть повернутися протягом 3 днів, і випишіть автоін’єктор адреналіну.',
          'Before discharge ask the patient to stand and check that the blood pressure holds. Explain that symptoms can return within 3 days, and prescribe an adrenaline autoinjector.',
          ['rcuk', 'utd-anaph'],
        ),
        point(
          'Направте хворого до алерголога ще до наступного курсу.',
          'Refer the patient to an allergist before the next course.',
          ['utd-chemo', 'rcuk'],
        ),
      ],
    },
    {
      id: 'ordinary',
      title: text(
        'Звичайна інфузійна реакція: лікуйте за ступенем',
        'Ordinary infusion reaction: treat by grade',
      ),
      timing: text('Поки введення зупинено', 'While the infusion is stopped'),
      actions: [
        point(
          'Дайте парацетамол 650 мг усередину та дифенгідрамін 50 мг у вену. За українською інструкцією дифенгідрамін вводять крапельно у 100 мл 0,9 % натрію хлориду; швидкий укол може знизити тиск.',
          'Give paracetamol 650 mg by mouth and diphenhydramine 50 mg into a vein. The Ukrainian label gives diphenhydramine as a drip in 100 mL of 0.9% sodium chloride; a fast injection can lower the blood pressure.',
          ['utd-mab', 'utd-anaph', 'dimedrol-ua'],
        ),
        point(
          'Дочекайтеся, доки зникнуть усі симптоми. Щойно з’являться кропив’янка, свистяче дихання, набряк або падіння тиску, лікуйте це як анафілаксію.',
          'Wait until every symptom has gone. As soon as urticaria, wheeze, swelling or low blood pressure appears, treat it as anaphylaxis.',
          ['utd-chemo', 'utd-mab'],
        ),
      ],
      branches: [
        {
          condition: text(
            'Перший або другий ступінь, симптоми повністю минули',
            'Grade 1 or 2, symptoms completely gone',
          ),
          actions: [
            point(
              'Поновіть введення з половини тієї швидкості, на якій почалася реакція. Приклад: почалася на 100 мл/год — продовжуйте з 50 мл/год. Якщо реакція не повторюється, поступово збільшуйте.',
              'Restart at half the rate at which the reaction began. Example: it began at 100 mL/h, so go on at 50 mL/h. If it does not recur, increase step by step.',
              ['esmo', 'utd-mab', 'darzalex'],
              'ESMO IV–B',
            ),
            point(
              'Виняток — препарати платини: їх після реакції будь-якого ступеня не поновлюйте.',
              'Platinum drugs are the exception: do not restart them after a reaction of any grade.',
              ['utd-chemo'],
            ),
          ],
          next: 'by-drug',
        },
        {
          condition: text(
            'Третій ступінь без ознак анафілаксії',
            'Grade 3 without signs of anaphylaxis',
          ),
          actions: [
            point(
              'Зупиніть введення, введіть адреналін і антигістамінний препарат. Якщо бронхоспазм або набряк тримаються, додайте метилпреднізолон 125 мг у вену.',
              'Stop the infusion, give adrenaline and an antihistamine. If bronchospasm or swelling persists, add methylprednisolone 125 mg into a vein.',
              ['utd-mab', 'utd-chemo'],
            ),
            point(
              'ESMO загалом радить після третього ступеня введення не поновлювати, UpToDate здебільшого теж. Інструкції ритуксимабу, обінутузумабу й даратумумабу допускають поновлення не більш як з половини швидкості, коли всі симптоми зникли.',
              'After grade 3 ESMO in general advises not restarting, and UpToDate mostly agrees. The labels of rituximab, obinutuzumab and daratumumab allow a restart at no more than half the rate once every symptom has gone.',
              ['esmo', 'utd-mab', 'mabthera', 'gazyvaro', 'darzalex'],
              'ESMO V–B',
            ),
          ],
          next: 'by-drug',
        },
        {
          condition: text(
            'Четвертий ступінь або ознаки анафілаксії',
            'Grade 4 or signs of anaphylaxis',
          ),
          actions: [
            point(
              'Вводьте адреналін у м’яз. Препарат більше не поновлюйте.',
              'Give intramuscular adrenaline. Do not restart the drug.',
              ['utd-mab', 'gazyvaro', 'darzalex', 'adcetris'],
            ),
          ],
          next: 'adrenaline',
        },
      ],
    },
    {
      id: 'by-drug',
      title: text(
        'Перевірте правила для цього препарату',
        'Check the rules for this particular drug',
      ),
      timing: text('Перед поновленням введення', 'Before restarting'),
      actions: [
        point(
          'Половину рахуйте від швидкості, на якій почалася реакція, а не від початкової чи найбільшої. Те саме правило діє і для мл/год, і для мг/год.',
          'Take half of the rate at which the reaction began, not of the starting or the highest rate. The same rule holds for mL/h and for mg/h.',
          ['esmo', 'mabthera', 'gazyvaro', 'darzalex'],
        ),
      ],
      branches: [
        {
          condition: text('Ритуксимаб', 'Rituximab'),
          actions: [
            point(
              'Після легкої або помірної реакції поновіть з половини швидкості, далі додавайте по 50 мг/год, але не швидше ніж 400 мг/год. Перед поновленням дайте ще одну дозу парацетамолу й антигістамінного препарату.',
              'After a mild or moderate reaction restart at half the rate, then add 50 mg/h at a time up to 400 mg/h at most. Give another dose of paracetamol and antihistamine before restarting.',
              ['utd-mab'],
            ),
            point(
              'Після тяжкої реакції можна поновлювати, лише коли зникли всі симптоми, а аналізи й рентген грудної клітки нормальні. UpToDate не радить робити цього того самого дня. Якщо така сама тяжка реакція повторилася, серйозно зважте, чи не відмовитися від препарату.',
              'After a severe reaction, restart only when every symptom has gone and the blood tests and chest X-ray are normal. UpToDate advises against doing so on the same day. If the same severe reaction recurs, seriously consider giving the drug up.',
              ['mabthera', 'utd-mab'],
            ),
          ],
        },
        {
          condition: text('Обінутузумаб', 'Obinutuzumab'),
          actions: [
            point(
              'Перший і другий ступінь: зменште швидкість, лікуйте симптоми, потім продовжуйте. Третій: зупиніть, а після зникнення симптомів поновіть не більш як з половини швидкості. Другий епізод третього ступеня або четвертий ступінь: більше не вводьте ніколи.',
              'Grade 1 and 2: slow down, treat the symptoms, then go on. Grade 3: stop, and once the symptoms have gone restart at no more than half the rate. A second grade 3 episode or grade 4: never give it again.',
              ['gazyvaro'],
            ),
            point(
              'При хронічній лімфоцитарній лейкемії, коли першу дозу розділено на два дні, у перший день після реакції можна через годину повернутися до 25 мг/год, але не швидше.',
              'In chronic lymphocytic leukaemia, when the first dose is split over two days, the day 1 infusion may return to 25 mg/h an hour after the reaction, but not go faster.',
              ['gazyvaro'],
            ),
          ],
        },
        {
          condition: text('Даратумумаб у вену', 'Intravenous daratumumab'),
          actions: [
            point(
              'Зупиняйте введення при реакції будь-якого ступеня. Після першого – третього ступеня поновіть не більш як з половини швидкості й не перевищуйте 200 мл/год. Третій епізод третього ступеня, четвертий ступінь або анафілаксія: більше не вводьте ніколи.',
              'Stop the infusion for a reaction of any grade. After grade 1 to 3 restart at no more than half the rate and do not exceed 200 mL/h. A third grade 3 episode, grade 4 or anaphylaxis: never give it again.',
              ['darzalex'],
            ),
          ],
        },
        {
          condition: text('Брентуксимаб ведотин', 'Brentuximab vedotin'),
          actions: [
            point(
              'Після звичайної реакції поновіть повільніше, коли симптоми минули, а перед наступними введеннями давайте премедикацію. Після анафілаксії препарат скасуйте назавжди.',
              'After an ordinary reaction restart more slowly once the symptoms have gone, and premedicate before later infusions. After anaphylaxis stop the drug for good.',
              ['adcetris'],
            ),
          ],
        },
        {
          condition: text(
            'Карбоплатин, оксаліплатин, цисплатин',
            'Carboplatin, oxaliplatin, cisplatin',
          ),
          actions: [
            point(
              'Не поновлюйте навіть після легкої реакції: при повторному введенні вона повертається щонайменше в половини хворих. Потрібні алерголог і шкірна проба. Замінити карбоплатин на оксаліплатин навмання теж небезпечно, бо часто є алергія на обидва.',
              'Do not restart even after a mild reaction: on re-exposure it returns in at least half of patients. An allergist and a skin test are needed. Swapping carboplatin for oxaliplatin blindly is dangerous too, because allergy to both is common.',
              ['utd-chemo'],
            ),
            point(
              'Відчуття, ніби важко вдихнути, після холодного напою чи повітря на тлі оксаліплатину — не алергія, а подразнення нервів. Зігрійте повітря, яким дихає хворий. Спершу переконайтеся, що насичення киснем нормальне, а свистячого дихання й набряку немає.',
              'A feeling of not being able to breathe in after a cold drink or cold air on oxaliplatin is not allergy but nerve irritation. Warm the air the patient breathes. First make sure that oxygen saturation is normal and there is no wheeze or swelling.',
              ['esmo'],
            ),
          ],
        },
        {
          condition: text('Паклітаксел, доцетаксел, етопозид', 'Paclitaxel, docetaxel, etoposide'),
          actions: [
            point(
              'Після легкої реакції без ознак анафілаксії введення поновлюють повільніше, з премедикацією глюкокортикоїдом і антигістамінним препаратом. Етопозид вводьте не швидше ніж за 30–60 хвилин.',
              'After a mild reaction without signs of anaphylaxis the infusion is restarted more slowly, with glucocorticoid and antihistamine premedication. Give etoposide over no less than 30–60 minutes.',
              ['utd-chemo', 'esmo'],
            ),
          ],
        },
        {
          condition: text(
            'Пегаспаргаза та інша аспарагіназа',
            'Pegaspargase and other asparaginase',
          ),
          actions: [
            point(
              'Після тяжкої алергічної реакції препарат із кишкової палички більше не вводьте, а перейдіть на аспарагіназу з Erwinia. Після легкої виміряйте активність аспарагінази через 3–7 днів: якщо вона не перевищує 0,1 МО/мл, препарат не діє і його теж міняють.',
              'After a severe allergic reaction do not give the E. coli product again; switch to Erwinia asparaginase. After a mild one measure asparaginase activity 3–7 days later: if it is not above 0.1 IU/mL, the drug is not working and is changed as well.',
              ['utd-chemo', 'oncaspar'],
            ),
          ],
        },
        {
          condition: text('Блеоміцин', 'Bleomycin'),
          actions: [
            point(
              'При тяжкій реакції з дуже високою температурою, сплутаністю свідомості чи падінням тиску припиніть введення, вливайте рідину, дайте глюкокортикоїд, жарознижувальний та антигістамінний препарат.',
              'In a severe reaction with very high temperature, confusion or low blood pressure stop the drug, give fluids, a glucocorticoid, an antipyretic and an antihistamine.',
              ['utd-chemo'],
            ),
          ],
        },
        {
          condition: text(
            'Ліпосомальний доксорубіцин або даунорубіцин',
            'Liposomal doxorubicin or daunorubicin',
          ),
          actions: [
            point(
              'Реакції зазвичай легкі й минають, якщо вводити повільніше. Починайте не швидше ніж 1 мг/хв.',
              'Reactions are usually mild and settle when the infusion is slowed. Start no faster than 1 mg/min.',
              ['utd-chemo'],
            ),
          ],
        },
      ],
    },
    {
      id: 'next-course',
      title: text(
        'До наступного курсу вирішіть, чи вводити препарат знову',
        'Before the next course decide whether to give the drug again',
      ),
      timing: text('До наступного введення', 'Before the next infusion'),
      actions: [
        point(
          'Після звичайної реакції наступне введення можливе з посиленою премедикацією й меншою початковою швидкістю.',
          'After an ordinary reaction the next infusion is possible with stronger premedication and a lower starting rate.',
          ['utd-mab', 'utd-chemo'],
        ),
        point(
          'Після анафілаксії спершу шукайте заміну препарату. Якщо заміни немає, алерголог вирішує, чи можлива десенсибілізація.',
          'After anaphylaxis first look for another drug. If there is none, the allergist decides whether desensitisation is possible.',
          ['utd-chemo'],
        ),
        point(
          'Десенсибілізація — це введення препарату дедалі більшими порціями, від дуже малих, у досвідченому центрі. Вона дає лише тимчасову переносимість, тому її повторюють перед кожним курсом.',
          'Desensitisation means giving the drug in steadily larger portions, starting very small, in an experienced centre. It gives only temporary tolerance, so it is repeated for every course.',
          ['utd-chemo'],
        ),
        point(
          'Якщо хворий спокійно переніс препарат за кілька днів після анафілаксії, це не доводить безпеки: тучні клітини ще днями або тижнями лишаються виснаженими.',
          'If the patient tolerates the drug a few days after anaphylaxis, that does not prove it is safe: the mast cells stay exhausted for days to weeks.',
          ['utd-chemo'],
        ),
      ],
      branches: [
        {
          condition: text(
            'Був висип із пухирями чи відшаруванням шкіри, синдром Стівенса – Джонсона, токсичний епідермальний некроліз або DRESS (висип, гарячка, еозинофілія, ураження органів)',
            'There was a blistering or peeling rash, Stevens–Johnson syndrome, toxic epidermal necrolysis or DRESS (rash, fever, eosinophilia, organ damage)',
          ),
          actions: [
            point(
              'Не вводьте цей препарат більше ніколи. Десенсибілізація тут абсолютно протипоказана.',
              'Never give this drug again. Desensitisation is absolutely contraindicated here.',
              ['utd-chemo', 'utd-mab'],
            ),
          ],
        },
      ],
    },
  ],
  drugs: [
    {
      name: text('Адреналін у м’яз (перша лінія)', 'Intramuscular adrenaline (first line)'),
      dose: text(
        '0,5 мг, тобто 0,5 мл нерозведеного розчину 1 мг/мл, у передньо-зовнішню поверхню середини стегна. При масі до 50 кг — 0,01 мг/кг. Повторювати кожні 5 хвилин, доки не поліпшаться дихання й тиск.',
        '0.5 mg, that is 0.5 mL of undiluted 1 mg/mL solution, into the front outer side of the mid-thigh. At 50 kg or less, 0.01 mg/kg. Repeat every 5 minutes until breathing and blood pressure improve.',
      ),
      note: text(
        'На українській ампулі написано 1,82 мг/мл: це маса солі, адреналіну тартрату, і вона відповідає 1 мг/мл самого адреналіну. Дозу не перераховуйте: 0,5 мг — це 0,5 мл. Абсолютних протипоказань при анафілаксії немає.',
        'The Ukrainian ampoule states 1.82 mg/mL: that is the mass of the salt, adrenaline tartrate, and equals 1 mg/mL of adrenaline itself. Do not recalculate the dose: 0.5 mg is 0.5 mL. In anaphylaxis there are no absolute contraindications.',
      ),
      sources: ['rcuk', 'utd-anaph', 'esmo', 'wao', 'register'],
    },
    {
      name: text(
        'Адреналін крапельно у вену, коли дози в м’яз не допомогли',
        'Adrenaline infusion when intramuscular doses have failed',
      ),
      dose: text(
        '1 мг у 100 мл 0,9 % натрію хлориду (10 мкг/мл). Почати з 0,5–1 мл/кг/год; 0,5 мл/кг/год — це приблизно 0,1 мкг/кг/хв. Для 70 кг: 35–70 мл/год.',
        '1 mg in 100 mL of 0.9% sodium chloride (10 mcg/mL). Start at 0.5–1 mL/kg/h; 0.5 mL/kg/h is about 0.1 mcg/kg/min. For 70 kg: 35–70 mL/h.',
      ),
      note: text(
        'UpToDate розводить слабше: 1 мг у 250 мл (4 мкг/мл) або 1 мг у 1000 мл (1 мкг/мл). Стартова доза та сама, 0,1 мкг/кг/хв, але для 70 кг це вже 105 або 420 мл/год. Кожні 2–3 хвилини її змінюють на 0,05 мкг/кг/хв. Завжди звіряйте розведення з розрахунком.',
        'UpToDate uses weaker solutions: 1 mg in 250 mL (4 mcg/mL) or 1 mg in 1000 mL (1 mcg/mL). The starting dose is the same, 0.1 mcg/kg/min, but for 70 kg that means 105 or 420 mL/h. It is adjusted by 0.05 mcg/kg/min every 2–3 minutes. Always match the dilution to the calculation.',
      ),
      sources: ['rcuk', 'utd-anaph'],
    },
    {
      name: text(
        'Адреналін уколом у вену: лише реаніматолог і лише перед зупинкою серця',
        'Intravenous adrenaline bolus: intensive care only, and only when arrest is imminent',
      ),
      dose: text(
        '50 мкг за раз. Це 5 мл розчину 10 мкг/мл або 0,5 мл розчину 0,1 мг/мл. UpToDate допускає 50–100 мкг частинами по 1–2 мл розчину 10 мкг/мл за 1–2 хвилини.',
        '50 mcg at a time. That is 5 mL of a 10 mcg/mL solution or 0.5 mL of a 0.1 mg/mL solution. UpToDate allows 50–100 mcg in portions of 1–2 mL of the 10 mcg/mL solution over 1–2 minutes.',
      ),
      note: text(
        'Це в 10 разів менше за дозу в м’яз. Сплутані дози викликають аритмію та інфаркт. Якщо насос уже готовий, безпечніше вводити крапельно.',
        'This is 10 times less than the intramuscular dose. Mixed-up doses cause arrhythmia and infarction. If the pump is ready, an infusion is safer.',
      ),
      sources: ['rcuk', 'utd-anaph'],
    },
    {
      name: text(
        'Натрію хлорид 0,9 % або інший кристалоїд',
        'Sodium chloride 0.9% or another crystalloid',
      ),
      dose: text(
        '500–1000 мл у вену якнайшвидше, повторювати за тиском. У перші хвилини може знадобитися 1–2 л.',
        '500–1000 mL intravenously as fast as possible, repeated according to blood pressure. 1–2 L may be needed in the first minutes.',
      ),
      note: text(
        'Розчини з глюкозою та колоїди не використовуйте. Стежте, чи не перевантажено хворого рідиною.',
        'Do not use glucose solutions or colloids. Watch for fluid overload.',
      ),
      sources: ['rcuk', 'utd-anaph'],
    },
    {
      name: text('Сальбутамол при бронхоспазмі', 'Salbutamol for bronchospasm'),
      dose: text(
        '2,5–5 мг через небулайзер або 2–3 вдихи з балончика, за потреби повторити.',
        '2.5–5 mg by nebuliser or 2–3 puffs of an inhaler, repeated if needed.',
      ),
      note: text(
        'Лише як доповнення до адреналіну. В Україні є небули 2,5 мг у 2,5 мл.',
        'Only in addition to adrenaline. Nebules of 2.5 mg in 2.5 mL are available in Ukraine.',
      ),
      sources: ['utd-anaph', 'register'],
    },
    {
      name: text(
        'Глюкагон, якщо хворий приймає бета-блокатор',
        'Glucagon for a patient on a beta-blocker',
      ),
      dose: text(
        '1–5 мг у вену повільно, за 5 хвилин, далі крапельно 5–15 мкг/хв.',
        '1–5 mg intravenously over 5 minutes, then an infusion of 5–15 mcg/min.',
      ),
      note: text(
        'Швидке введення викликає блювання. Один набір ГлюкаГен містить лише 1 мг, тому може знадобитися кілька наборів. Зверніть увагу: мікрограми на хвилину, а не міліграми.',
        'Fast injection causes vomiting. One GlucaGen kit holds only 1 mg, so several kits may be needed. Note: micrograms per minute, not milligrams.',
      ),
      sources: ['utd-anaph', 'esmo', 'register'],
    },
    {
      name: text('Дифенгідрамін (Димедрол)', 'Diphenhydramine'),
      dose: text(
        '25–50 мг у вену. За UpToDate — повільно, щонайменше за 5 хвилин, повторювати через 4–6 годин. За українською інструкцією — 20–50 мг крапельно у 100 мл 0,9 % натрію хлориду.',
        '25–50 mg intravenously. UpToDate: slowly, over at least 5 minutes, repeated after 4–6 hours. Ukrainian label: 20–50 mg as a drip in 100 mL of 0.9% sodium chloride.',
      ),
      note: text(
        'Лише від свербежу та кропив’янки або при звичайній інфузійній реакції. В ампулі 10 мг в 1 мл, тож 50 мг — це 5 ампул. Викликає сонливість, яку легко сплутати з погіршенням.',
        'Only for itch and urticaria, or for an ordinary infusion reaction. The ampoule holds 10 mg in 1 mL, so 50 mg is 5 ampoules. It causes drowsiness that is easily taken for deterioration.',
      ),
      sources: ['utd-anaph', 'utd-mab', 'dimedrol-ua', 'register'],
      drugId: 'diphenhydramine',
    },
    {
      name: text('Хлоропірамін (Супрастин)', 'Chloropyramine'),
      dose: text(
        '20–40 мг (1–2 ампули) на добу в м’яз, за українською інструкцією.',
        '20–40 mg (1–2 ampoules) a day intramuscularly, by the Ukrainian label.',
      ),
      note: text(
        'Міжнародні настанови цього препарату не згадують. Українська інструкція радить при анафілактичному шоку починати з введення у вену, але дози для цього не наводить. Адреналіну він не замінює.',
        'International guidelines do not mention this drug. The Ukrainian label advises starting intravenously in anaphylactic shock but gives no dose for that. It does not replace adrenaline.',
      ),
      sources: ['suprastin-ua'],
      drugId: 'chloropyramine',
    },
    {
      name: text('Фамотидин', 'Famotidine'),
      dose: text(
        '20 мг у вену щонайменше за 2 хвилини.',
        '20 mg intravenously over at least 2 minutes.',
      ),
      note: text(
        'Необов’язковий: UpToDate допускає його разом з антигістамінним препаратом, а британська настанова не бачить доказів користі.',
        'Optional: UpToDate allows it together with an antihistamine, while the UK guideline sees no evidence of benefit.',
      ),
      sources: ['utd-anaph', 'rcuk'],
      drugId: 'famotidine',
    },
    {
      name: text('Метилпреднізолон', 'Methylprednisolone'),
      dose: text(
        '80–125 мг у вену один раз, якщо бронхоспазм тримається або адреналіну знадобилося багато.',
        '80–125 mg intravenously once, if bronchospasm persists or much adrenaline was needed.',
      ),
      note: text(
        'Лише як доповнення: адреналіну не замінює й рутинно не потрібен.',
        'Only as an addition: it does not replace adrenaline and is not needed routinely.',
      ),
      sources: ['utd-anaph', 'utd-mab'],
      drugId: 'methylprednisolone',
    },
    {
      name: text('Гідрокортизон', 'Hydrocortisone'),
      dose: text(
        '200 мг у вену, якщо анафілаксія не піддається адреналіну.',
        '200 mg intravenously if anaphylaxis does not respond to adrenaline.',
      ),
      note: text(
        'Вибирайте один глюкокортикоїд: або цей, або метилпреднізолон. Для премедикації перед обінутузумабом гідрокортизон не годиться, бо реакцій не зменшує.',
        'Choose one glucocorticoid: either this or methylprednisolone. Hydrocortisone is no use as premedication before obinutuzumab, as it does not reduce reactions.',
      ),
      sources: ['rcuk', 'gazyvaro'],
      drugId: 'hydrocortisone',
    },
    {
      name: text('Парацетамол при ознобі та гарячці', 'Paracetamol for chills and fever'),
      dose: text('650 мг усередину.', '650 mg by mouth.'),
      note: text(
        'При звичайній інфузійній реакції. У премедикації перед обінутузумабом інструкція називає 1000 мг.',
        'For an ordinary infusion reaction. As premedication before obinutuzumab the label gives 1000 mg.',
      ),
      sources: ['utd-mab', 'gazyvaro'],
      drugId: 'paracetamol',
    },
  ],
  escalate: [
    point(
      'Після двох доз адреналіну в м’яз дихання або тиск не поліпшилися.',
      'Breathing or blood pressure has not improved after two intramuscular doses of adrenaline.',
      ['rcuk'],
    ),
    point(
      'Голос став хрипким, вдих гучний, набрякають язик або горло: анестезіолог потрібен негайно, поки інтубація ще можлива.',
      'The voice is hoarse, breathing in is noisy, the tongue or throat is swelling: the anaesthetist is needed at once, while intubation is still possible.',
      ['utd-anaph'],
    ),
    point(
      'Потрібен адреналін крапельно у вену або глюкагон.',
      'An adrenaline infusion or glucagon is needed.',
      ['rcuk', 'utd-anaph'],
    ),
    point(
      'Крапельний адреналін не втримує тиск. У реанімації додають інший судинозвужувальний препарат, наприклад норадреналін або вазопресин, а в крайньому разі — екстракорпоральну оксигенацію.',
      'The adrenaline infusion does not hold the blood pressure. Intensive care adds another vasopressor, such as noradrenaline or vasopressin, and as a last resort extracorporeal oxygenation.',
      ['utd-anaph'],
    ),
    point(
      'Після блеоміцину з’явилися дуже висока температура, сплутаність свідомості й падіння тиску.',
      'Very high temperature, confusion and low blood pressure after bleomycin.',
      ['utd-chemo'],
    ),
  ],
  avoid: [
    point(
      'Не починайте з антигістамінного препарату чи глюкокортикоїду замість адреналіну: вони не рятують ні дихання, ні тиск, а час втрачено.',
      'Do not start with an antihistamine or a glucocorticoid instead of adrenaline: they save neither the breathing nor the blood pressure, and time is lost.',
      ['rcuk', 'utd-anaph'],
    ),
    point(
      'Не вводьте у вену 0,5 мг адреналіну, призначені для м’яза. Українська інструкція допускає 0,5 мл повільно у вену, але сучасні настанови в 10 разів обережніші.',
      'Do not give the intramuscular dose of 0.5 mg of adrenaline into a vein. The Ukrainian label allows 0.5 mL slowly into a vein, but current guidelines are 10 times more cautious.',
      ['rcuk', 'utd-anaph', 'adrenaline-ua'],
    ),
    point(
      'Не саджайте й не піднімайте хворого з низьким тиском, навіть щоб перевезти його чи відвести до туалету.',
      'Do not sit up or stand a patient with low blood pressure, even for transport or to go to the toilet.',
      ['utd-anaph', 'rcuk'],
    ),
    point(
      'Не поновлюйте препарат після анафілаксії «повільніше й під прикриттям» премедикації.',
      'Do not restart the drug after anaphylaxis “more slowly and under cover” of premedication.',
      ['utd-chemo', 'esmo'],
    ),
    point(
      'Не відкладайте адреналін через вік, хворобу серця або бета-блокатор: без нього анафілаксія небезпечніша.',
      'Do not withhold adrenaline because of age, heart disease or a beta-blocker: anaphylaxis without it is more dangerous.',
      ['utd-anaph'],
    ),
    point(
      'Не відмовляйтеся від уколу в м’яз через низькі тромбоцити чи погане згортання крові: анафілаксія небезпечніша за гематому. Так радить британська настанова щодо реакцій на переливання крові.',
      'Do not withhold the injection into the muscle because of low platelets or poor clotting: anaphylaxis is more dangerous than a haematoma. This is the advice of the British guideline on transfusion reactions.',
      ['bsh-atr'],
      'BSH 1A',
    ),
    point(
      'Не вводьте антигістамінний препарат у вену швидко: тиск може впасти ще нижче.',
      'Do not inject an antihistamine into a vein quickly: the blood pressure can fall further.',
      ['utd-anaph'],
    ),
  ],
  monitoring: [
    point(
      'Поки хворий нестабільний, електрокардіограма й насичення киснем під контролем безперервно, тиск — щонайменше кожні 5 хвилин.',
      'While the patient is unstable, watch the electrocardiogram and oxygen saturation continuously and measure blood pressure at least every 5 minutes.',
      ['rcuk'],
    ),
    point(
      'Після першого поліпшення стан може погіршитися знову, зокрема після тяжкої реакції на ритуксимаб. Тому не знімайте монітор одразу.',
      'After the first improvement the patient can get worse again, notably after a severe rituximab reaction. So do not take the monitor off straight away.',
      ['mabthera', 'rcuk'],
    ),
    point(
      'Після пегаспаргази спостерігайте за кожним хворим годину, маючи поруч адреналін і кисень.',
      'After pegaspargase observe every patient for an hour with adrenaline and oxygen at hand.',
      ['oncaspar'],
    ),
    point(
      'Після першої підшкірної дози даратумумабу UpToDate радить спостерігати щонайменше 6 годин: у половини хворих реакція починається пізніше ніж через 3,4 години, а після введення у вену — вже через 1,5 години.',
      'After the first subcutaneous dose of daratumumab UpToDate advises at least 6 hours of observation: the reaction starts after a median of 3.4 hours, against 1.5 hours with the intravenous form.',
      ['utd-mab'],
    ),
    point(
      'Попередьте хворого про пізні реакції. Гарячка, біль у суглобах і висип після ритуксимабу можуть означати сироваткову хворобу. Болючий висип, пухирі або виразки в роті через 1–13 тижнів можуть бути синдромом Стівенса – Джонсона: треба негайно до лікаря.',
      'Warn the patient about late reactions. Fever, joint pain and rash after rituximab can mean serum sickness. A painful rash, blisters or mouth ulcers 1–13 weeks later can be Stevens–Johnson syndrome: see a doctor at once.',
      ['utd-mab'],
    ),
    point(
      'Висип у перші дні після таксану буває в 10–15 % хворих і може передувати гострій реакції під час наступного введення. Розпитайте про нього перед кожним курсом.',
      'A rash in the days after a taxane occurs in 10–15% of patients and can precede an acute reaction at the next infusion. Ask about it before every course.',
      ['utd-chemo'],
    ),
  ],
  prevention: [
    point(
      'Перед кожним введенням перевірте, чи під рукою адреналін, кисень і шприци, та спитайте про минулі реакції й бета-блокатори. Премедикація зменшує звичайні реакції, але від анафілаксії не захищає.',
      'Before every infusion check that adrenaline, oxygen and syringes are at hand, and ask about earlier reactions and beta-blockers. Premedication reduces ordinary reactions but does not protect against anaphylaxis.',
      ['utd-chemo', 'esmo'],
    ),
    point(
      'Ритуксимаб: за 30 хвилин парацетамол 650 мг і дифенгідрамін 50 мг усередину. Перше введення починають з 50 мг/год і додають по 50 мг/год кожні 30 хвилин; наступні — зі 100 мг/год і додають по 100. Найбільша швидкість в обох випадках 400 мг/год.',
      'Rituximab: paracetamol 650 mg and diphenhydramine 50 mg by mouth 30 minutes before. The first infusion starts at 50 mg/h and rises by 50 mg/h every 30 minutes; later ones start at 100 mg/h and rise by 100. The highest rate is 400 mg/h in both cases.',
      ['utd-mab', 'mabthera'],
    ),
    point(
      'Ритуксимаб при пухлинних клітинах у крові 25 × 10⁹/л і більше: вводьте першу дозу повільніше або розділіть її на два дні. При лімфоцитах понад 25 × 10⁹/л у хворих на хронічну лімфоцитарну лейкемію інструкція радить преднізолон 100 мг у вену незадовго до введення.',
      'Rituximab with 25 × 10⁹/L or more tumour cells in the blood: give the first dose more slowly or split it over two days. In chronic lymphocytic leukaemia with lymphocytes above 25 × 10⁹/L the label advises prednisolone 100 mg intravenously shortly before the infusion.',
      ['mabthera'],
    ),
    point(
      'Обінутузумаб, перший цикл: щонайменше за годину дексаметазон 20 мг або метилпреднізолон 80 мг у вену, а щонайменше за 30 хвилин парацетамол 1000 мг і дифенгідрамін 50 мг. Гідрокортизон тут не допомагає. Зважте, чи не утриматися від ліків, що знижують тиск: за 12 годин до введення, під час нього й ще годину після.',
      'Obinutuzumab, first cycle: at least an hour before, dexamethasone 20 mg or methylprednisolone 80 mg intravenously, and at least 30 minutes before, paracetamol 1000 mg and diphenhydramine 50 mg. Hydrocortisone does not help here. Consider withholding blood pressure drugs from 12 hours before the infusion until an hour after it.',
      ['gazyvaro'],
    ),
    point(
      'Даратумумаб у вену: за 1–3 години глюкокортикоїд (метилпреднізолон 100 мг або, у комбінаціях, дексаметазон 20 мг), парацетамол 650–1000 мг і дифенгідрамін 25–50 мг. Перед першим введенням UpToDate радить додати монтелукаст.',
      'Intravenous daratumumab: 1–3 hours before, a glucocorticoid (methylprednisolone 100 mg or, in combinations, dexamethasone 20 mg), paracetamol 650–1000 mg and diphenhydramine 25–50 mg. UpToDate suggests adding montelukast before the first infusion.',
      ['darzalex', 'utd-mab'],
    ),
    point(
      'Брентуксимаб ведотин рутинної премедикації не потребує. Якщо реакція вже була, перед наступними введеннями давайте парацетамол, антигістамінний препарат і глюкокортикоїд.',
      'Brentuximab vedotin needs no routine premedication. If there has been a reaction, give paracetamol, an antihistamine and a glucocorticoid before later infusions.',
      ['adcetris', 'utd-mab'],
    ),
    point(
      'Паклітаксел: дексаметазон 20 мг усередину за 12 і за 6 годин, а за 30 хвилин у вену антигістамінний препарат і фамотидин. Доцетаксел: дексаметазон 8 мг усередину двічі на день 3 дні, починаючи за добу до введення.',
      'Paclitaxel: dexamethasone 20 mg by mouth 12 and 6 hours before, then an antihistamine and famotidine intravenously 30 minutes before. Docetaxel: dexamethasone 8 mg by mouth twice a day for 3 days, starting the day before the infusion.',
      ['utd-chemo'],
    ),
    point(
      'Пегаспаргаза: за 30–60 хвилин парацетамол, антигістамінний препарат і фамотидин. Для аспарагінази з Erwinia премедикація не обов’язкова.',
      'Pegaspargase: paracetamol, an antihistamine and famotidine 30–60 minutes before. Erwinia asparaginase does not require premedication.',
      ['oncaspar', 'utd-chemo'],
    ),
  ],
  remarks: [
    point(
      'Повторна доза адреналіну. UpToDate і британська настанова: через 5 хвилин. ESMO та Всесвітня організація алергії: через 5–15 хвилин. На сторінці взято 5 хвилин.',
      'Repeat dose of adrenaline. UpToDate and the UK guideline: after 5 minutes. ESMO and the World Allergy Organization: after 5–15 minutes. This page uses 5 minutes.',
      ['utd-anaph', 'rcuk', 'esmo', 'wao'],
    ),
    point(
      'Коли переходити на введення адреналіну у вену. Британська настанова: після двох доз у м’яз. UpToDate вважає анафілаксію рефрактерною після трьох доз або більше. На сторінці взято дві.',
      'When to move to intravenous adrenaline. The UK guideline: after two intramuscular doses. UpToDate calls anaphylaxis refractory after three doses or more. This page uses two.',
      ['rcuk', 'utd-anaph'],
    ),
    point(
      'Українська інструкція до адреналіну при анафілактичному шоку ставить на перше місце 0,5 мл повільно у вену, розведені у 20 мл 40 % глюкози, а введення в м’яз чи під шкіру — на друге. Це 500 мкг у вену, тоді як британська настанова називає 50 мкг, а UpToDate 50–100 мкг. Для крапельного введення інструкція починає з 1 мкг/хв.',
      'The Ukrainian adrenaline label for anaphylactic shock puts 0.5 mL slowly into a vein, diluted in 20 mL of 40% glucose, first, and the intramuscular or subcutaneous route second. That is 500 mcg into a vein, whereas the UK guideline gives 50 mcg and UpToDate 50–100 mcg. For the infusion the label starts at 1 mcg/min.',
      ['adrenaline-ua', 'rcuk', 'utd-anaph'],
    ),
    point(
      'Глюкагон. UpToDate та ESMO: 1–5 мг, далі 5–15 мкг/хв. Британська настанова: 1 мг, далі повторити або крапельно 1–2 мг/год. В огляді ESMO Open 2024 року швидкість надруковано як 5–15 мг/хв; це в 1000 разів більше, ніж в інших джерелах, тому вважайте це друкарською помилкою. Там само атропін надруковано в міліграмах замість мікрограмів (600).',
      'Glucagon. UpToDate and ESMO: 1–5 mg, then 5–15 mcg/min. The UK guideline: 1 mg, then repeat or infuse 1–2 mg/h. The 2024 ESMO Open review prints the rate as 5–15 mg/min; that is 1000 times more than the other sources, so take it as a misprint. The same review prints atropine in milligrams instead of micrograms (600).',
      ['utd-anaph', 'esmo', 'rcuk', 'esmo-open'],
    ),
    point(
      'Глюкокортикоїди. ESMO 2017 року радить їх, щоб запобігти повторній хвилі анафілаксії. UpToDate і британська настанова доказів цього не бачать і рутинно не призначають.',
      'Glucocorticoids. ESMO 2017 advises them to prevent a second wave of anaphylaxis. UpToDate and the UK guideline see no evidence for this and do not use them routinely.',
      ['esmo', 'utd-anaph', 'rcuk'],
    ),
    point(
      'Тривалість спостереження після зникнення симптомів. UpToDate: щонайменше година, а після тяжкої реакції 12 годин. Британська настанова: 2, 6 або 12 годин залежно від ризику; виписка вже через 2 години можлива лише за кількох умов водночас, їх наведено в алгоритмі. ESMO: доба після тяжкої реакції.',
      'Length of observation after the symptoms have gone. UpToDate: at least one hour, and 12 hours after a severe reaction. The UK guideline: 2, 6 or 12 hours depending on risk; discharge after only 2 hours requires several conditions at once, listed in the algorithm. ESMO: 24 hours after a severe reaction.',
      ['utd-anaph', 'rcuk', 'esmo'],
    ),
    point(
      'Час забору триптази. Британська настанова: найкраще через 1–2 години, не пізніше ніж через 4. UpToDate: через 1–3 години в темі про хіміотерапію і через 30 хвилин – 2 години в темі про антитіла.',
      'Timing of tryptase. The UK guideline: ideally at 1–2 hours, no later than 4. UpToDate: 1–3 hours in the chemotherapy topic and 30 minutes to 2 hours in the antibody topic.',
      ['rcuk', 'utd-chemo', 'utd-mab'],
    ),
    point(
      'Дифенгідрамін на добу. UpToDate: до 400 мг. Українська інструкція: до 150 мг при введенні в м’яз.',
      'Daily maximum of diphenhydramine. UpToDate: up to 400 mg. The Ukrainian label: up to 150 mg when given intramuscularly.',
      ['utd-anaph', 'dimedrol-ua'],
    ),
    point(
      'Україна, Державний реєстр на 22.12.2026. Зареєстровані адреналін в ампулах 1 мг/мл, автоін’єктор ЕпіПен 0,3 мг, набір ГлюкаГен 1 мг, сальбутамол у небулах. Цетиризину для ін’єкцій, якому UpToDate віддає перевагу, немає, тому на сторінці наведено дифенгідрамін. Чи є препарати у вашому відділенні, перевірте заздалегідь.',
      'Ukraine, State Register on 22 December 2026. Registered: adrenaline ampoules 1 mg/mL, the EpiPen 0.3 mg autoinjector, the GlucaGen 1 mg kit, salbutamol nebules. Injectable cetirizine, which UpToDate prefers, is not registered, so this page gives diphenhydramine. Check ahead of time what your department has.',
      ['register', 'utd-anaph'],
    ),
    point(
      'Чого не прочитано. Настанова Європейської академії алергології (EAACI) 2021 року була недоступна, тож тут її не враховано. Британська настанова має редакцію травня 2021 року, новішої не знайдено.',
      'What was not read. The 2021 guideline of the European Academy of Allergy (EAACI) was not accessible, so it is not taken into account here. The UK guideline is the May 2021 edition; no newer one was found.',
      ['rcuk'],
    ),
  ],
  links: [
    {
      label: text(
        'Синдром вивільнення цитокінів і нейротоксичність',
        'Cytokine release syndrome and neurotoxicity',
      ),
      to: routes.emergency('cytokine-release-syndrome'),
    },
    {
      label: text('Гострі реакції на переливання крові', 'Acute transfusion reactions'),
      to: routes.emergency('transfusion-reactions'),
    },
    {
      label: text('Синдром лізису пухлини', 'Tumour lysis syndrome'),
      to: routes.emergency('tumor-lysis'),
    },
    {
      label: text(
        'Сепсис і септичний шок при нейтропенії',
        'Sepsis and septic shock in the neutropenic patient',
      ),
      to: routes.emergency('neutropenic-sepsis'),
    },
  ],
  articles: ['moz', 'uptodate', 'nccn', 'other'],
  sources: [
    {
      id: 'utd-anaph',
      name: 'UpToDate: Anaphylaxis: Emergency treatment',
      url: 'https://www.uptodate.com/contents/anaphylaxis-emergency-treatment',
      checkedOn: CHECKED,
      updatedOn: '2026-09-30',
    },
    {
      id: 'utd-chemo',
      name: 'UpToDate: Infusion reactions to systemic chemotherapy',
      url: 'https://www.uptodate.com/contents/infusion-reactions-to-systemic-chemotherapy',
      checkedOn: CHECKED,
      updatedOn: '2026-02-11',
    },
    {
      id: 'utd-mab',
      name: 'UpToDate: Infusion-related reactions to monoclonal antibodies for cancer therapy',
      url: 'https://www.uptodate.com/contents/infusion-related-reactions-to-monoclonal-antibodies-for-cancer-therapy',
      checkedOn: CHECKED,
      updatedOn: '2026-11-03',
    },
    {
      id: 'rcuk',
      name: 'Resuscitation Council UK: Emergency treatment of anaphylaxis, May 2021',
      url: 'https://www.resus.org.uk/sites/default/files/2021-05/Emergency%20Treatment%20of%20Anaphylaxis%20May%202021_0.pdf',
      checkedOn: CHECKED,
    },
    {
      id: 'esmo',
      name: 'ESMO 2017: Management of infusion reactions to systemic anticancer therapy (Ann Oncol 2017;28 Suppl 4:iv100)',
      url: 'https://www.annalsofoncology.org/article/S0923-7534(19)42146-7/fulltext',
      checkedOn: CHECKED,
    },
    {
      id: 'esmo-open',
      name: 'ESMO Open 2024: Management of infusion-related reactions in cancer therapy, strategies and challenges (2024;9:102922)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10937241/',
      checkedOn: CHECKED,
    },
    {
      id: 'wao',
      name: 'World Allergy Organization anaphylaxis guidance 2020',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7607509/',
      checkedOn: CHECKED,
    },
    {
      id: 'mabthera',
      name: 'SmPC: MabThera (rituximab), emc',
      url: 'https://www.medicines.org.uk/emc/product/793/smpc',
      checkedOn: CHECKED,
      updatedOn: '2026-06-09',
    },
    {
      id: 'gazyvaro',
      name: 'SmPC: Gazyvaro (obinutuzumab), emc',
      url: 'https://www.medicines.org.uk/emc/product/3279/smpc',
      checkedOn: CHECKED,
      updatedOn: '2026-09-18',
    },
    {
      id: 'darzalex',
      name: 'SmPC: Darzalex 20 mg/mL concentrate for infusion (daratumumab), emc',
      url: 'https://www.medicines.org.uk/emc/product/7250/smpc',
      checkedOn: CHECKED,
      updatedOn: '2026-10-01',
    },
    {
      id: 'adcetris',
      name: 'SmPC: Adcetris (brentuximab vedotin), emc',
      url: 'https://www.medicines.org.uk/emc/product/2859/smpc',
      checkedOn: CHECKED,
      updatedOn: '2026-02-12',
    },
    {
      id: 'oncaspar',
      name: 'EMA product information: Oncaspar (pegaspargase)',
      url: 'https://www.ema.europa.eu/en/documents/product-information/oncaspar-epar-product-information_en.pdf',
      checkedOn: CHECKED,
    },
    {
      id: 'adrenaline-ua',
      name: 'Інструкція МОЗ України: Адреналін-Дарниця, розчин для ін’єкцій (UA/5272/01/01)',
      url: 'https://www.drlz.com.ua/ibp/lz_www.nsf/id/251D25686B592AA4C2258EC9003B4A23/$file/UA52720101_E743.mht',
      checkedOn: CHECKED,
    },
    {
      id: 'dimedrol-ua',
      name: 'Інструкція МОЗ України: Димедрол-Дарниця, розчин для ін’єкцій (UA/4851/01/01)',
      url: 'https://www.drlz.com.ua/ibp/lz_www.nsf/id/5D79267BBA4AE407422589BE004A8851/$file/UA48510101_E096.mht',
      checkedOn: CHECKED,
    },
    {
      id: 'suprastin-ua',
      name: 'Інструкція МОЗ України: Супрастин, розчин для ін’єкцій (UA/0322/01/01)',
      url: 'https://www.drlz.com.ua/ibp/lz_www.nsf/id/E18D2765B76B07C942258E6F003BC32B/$file/UA03220101_998E.mht',
      checkedOn: CHECKED,
    },
    {
      id: 'bsh-atr',
      name: 'BSH 2023: Investigation and management of acute transfusion reactions (Br J Haematol 2023;201:832)',
      url: 'https://onlinelibrary.wiley.com/doi/full/10.1111/bjh.18789',
      checkedOn: '2026-12-22',
    },
    {
      id: 'register',
      name: 'Державний реєстр лікарських засобів України, вивантаження drlz.com.ua від 22.12.2026',
      url: 'https://data.gov.ua/dataset/fded13b8-4e2c-4c48-bf14-65d0e3106463',
      checkedOn: CHECKED,
    },
  ],
}

export default entry
