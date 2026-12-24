import { routes } from '../../../app/routes'
import { text, type Emergency } from '../types'

const entry: Emergency = {
  id: 'leukostasis',
  group: 'blood',
  title: text('Гіперлейкоцитоз і лейкостаз', 'Hyperleukocytosis and leukostasis'),
  summary: text(
    'Гіперлейкоцитоз — це понад 100 × 10⁹/л лейкоцитів у крові хворого на лейкемію. Лейкостаз — це вже симптоми: лейкемічні клітини закупорюють дрібні судини, найчастіше в легенях і мозку, і тканинам бракує кисню. Без негайного лікування смертність дуже висока, тому кількість лейкоцитів починають знижувати, щойно лейкостаз запідозрили.',
    'Hyperleukocytosis is a white cell count above 100 × 10⁹/L in a patient with leukaemia. Leukostasis is the stage with symptoms: leukaemic cells plug the small vessels, most often in the lungs and brain, and the tissues run short of oxygen. Untreated, it kills very often, so lowering the count starts as soon as leukostasis is suspected.',
  ),
  keywords: [
    'гіперлейкоцитоз',
    'лейкостаз',
    'лейкостатичний синдром',
    'лейкаферез',
    'лейкоцитаферез',
    'гідроксисечовина',
    'гідроксикарбамід',
    'циторедукція',
    'псевдогіперкаліємія',
    'hyperleukocytosis',
    'leukostasis',
    'leukapheresis',
    'leukocytapheresis',
    'hydroxyurea',
    'cytoreduction',
    'pseudohyperkalaemia',
  ],
  suspect: [
    {
      text: text(
        'Задишка й низьке насичення крові киснем у хворого на лейкемію з високими лейкоцитами. На знімку легень можуть бути розсіяні інтерстиційні або альвеолярні затемнення.',
        'Breathlessness and low oxygen saturation in a patient with leukaemia and a high white cell count. The chest imaging may show diffuse interstitial or alveolar shadowing.',
      ),
      sources: ['utd'],
    },
    {
      text: text(
        'Нові неврологічні симптоми: порушення зору, головний біль, запаморочення, шум у вухах, хитка хода, сплутаність, сонливість. Рідше — оніміння, раптова слабкість або кома.',
        'New neurological symptoms: disturbed vision, headache, dizziness, ringing in the ears, unsteady gait, confusion, drowsiness. Less often numbness, sudden weakness or coma.',
      ),
      sources: ['utd'],
    },
    {
      text: text(
        'Рідше страждають інші органи: ішемія міокарда, перевантаження правого шлуночка, погіршення функції нирок, тривала болісна ерекція (пріапізм), гостра ішемія кінцівки, інфаркт кишки.',
        'Other organs suffer less often: myocardial ischaemia, right ventricular overload, worsening kidney function, priapism, acute limb ischaemia, bowel infarction.',
      ),
      sources: ['utd'],
    },
    {
      text: text(
        'Гарячка є приблизно у 80 % хворих із лейкостазом. Її може спричиняти і сам лейкостаз, і інфекція, тому інфекцію шукають завжди.',
        'About 80% of patients with leukostasis have a fever. Leukostasis itself and infection can both cause it, so infection is always looked for.',
      ),
      sources: ['utd'],
    },
    {
      text: text(
        'Найчастіше лейкостаз буває при гострій мієлоїдній лейкемії, бо мієлоїдні бласти великі й малоеластичні. Високі лейкоцити частіше мають хворі з моноцитарними ознаками пухлини, мутацією FLT3 або перебудовою гена KMT2A.',
        'Leukostasis is most common in acute myeloid leukaemia, because myeloid blasts are large and deform poorly. High counts are more frequent with monocytic features, an FLT3 mutation or a KMT2A rearrangement.',
      ),
      sources: ['utd', 'asfa'],
    },
    {
      text: text(
        'Лейкоцити можуть швидко зрости вже під час лікування: на третиноїні при гострій промієлоцитарній лейкемії або на інгібіторах IDH1, IDH2 чи меніну при гострій мієлоїдній лейкемії.',
        'The count can also climb fast on treatment: with tretinoin in acute promyelocytic leukaemia, or with IDH1, IDH2 or menin inhibitors in acute myeloid leukaemia.',
      ),
      sources: ['utd'],
    },
  ],
  criteria: [
    {
      text: text(
        'Гіперлейкоцитоз визначають за аналізом крові: лейкоцитів понад 100 × 10⁹/л у хворого на лейкемію, незалежно від того, чи є симптоми. У деяких публікаціях межею беруть 50 × 10⁹/л.',
        'Hyperleukocytosis is a laboratory finding: a white cell count above 100 × 10⁹/L in a patient with leukaemia, with or without symptoms. Some publications draw the line at 50 × 10⁹/L.',
      ),
      sources: ['utd', 'eln'],
    },
    {
      text: text(
        'Лейкостаз — діагноз клінічний. Його ставлять, коли у хворого з гіперлейкоцитозом є симптоми нестачі кисню в тканинах, які ним можна пояснити. Біопсія не потрібна, і через небезпеку її майже не роблять.',
        'Leukostasis is a clinical diagnosis. It is made when a patient with hyperleukocytosis has symptoms of tissue hypoxia that the count can explain. A biopsy is not required and, being risky, is rarely done.',
      ),
      sources: ['utd'],
    },
    {
      text: text(
        'Гостра мієлоїдна лейкемія: лейкостаз можливий при лейкоцитах понад 100 × 10⁹/л, а якщо бластів багато — і при меншій кількості. Тому лейкостаз не можна виключити лише через те, що лейкоцитів менше ніж 100 × 10⁹/л.',
        'Acute myeloid leukaemia: leukostasis can occur above 100 × 10⁹/L and, when the share of blasts is high, below it too. So a count under 100 × 10⁹/L does not rule leukostasis out.',
      ),
      sources: ['utd', 'asfa'],
    },
    {
      text: text(
        'Гостра лімфобластна лейкемія: лейкостаз рідкісний і може не виникати, доки лейкоцити не перевищать 400 × 10⁹/л. Натомість частіше трапляються синдром лізису пухлини та дисеміноване внутрішньосудинне згортання.',
        'Acute lymphoblastic leukaemia: leukostasis is rare and may not appear until the count exceeds 400 × 10⁹/L. Tumour lysis syndrome and disseminated intravascular coagulation are the more common problems.',
      ),
      sources: ['utd', 'asfa'],
    },
    {
      text: text(
        'Хронічна мієлоїдна лейкемія: близько 100 × 10⁹/л лейкоцитів на момент діагнозу — звична картина, і в хронічній фазі лейкостаз дуже рідкісний. Він можливий, коли бластів багато, наприклад при бластному кризі, або коли лейкоцитів понад 400 × 10⁹/л.',
        'Chronic myeloid leukaemia: a count around 100 × 10⁹/L at diagnosis is usual, and leukostasis is very uncommon in the chronic phase. It can occur when there are many blasts, as in blast crisis, or above 400 × 10⁹/L.',
      ),
      sources: ['utd'],
    },
    {
      text: text(
        'Хронічна лімфоцитарна лейкемія: симптоми лейкостазу вкрай рідкісні, хіба що лейкоцитів понад 400 × 10⁹/л. Саме лише високе число лімфоцитів без лейкостазу не є підставою починати лікування.',
        'Chronic lymphocytic leukaemia: symptoms of leukostasis are exceedingly rare unless the count is above 400 × 10⁹/L. A high lymphocyte count alone, without leukostasis, is not a reason to start treatment.',
      ),
      sources: ['utd', 'nccn-cll'],
    },
  ],
  workup: [
    {
      text: text(
        'Загальний аналіз крові та мазок крові під мікроскопом. Попросіть порахувати тромбоцити вручну: автоматичний аналізатор сприймає уламки бластів як тромбоцити й завищує їхню кількість.',
        'Full blood count and a blood film. Have the platelets counted by hand: the analyser takes fragments of blasts for platelets and overestimates them.',
      ),
      sources: ['utd'],
    },
    {
      text: text(
        'Насичення крові киснем міряйте пульсоксиметром. Парціальний тиск кисню в артеріальній крові може бути хибно низьким, бо пухлинні клітини споживають кисень просто в пробірці, навіть якщо її везуть на льоду.',
        'Measure oxygen saturation with a pulse oximeter. The arterial oxygen pressure can be falsely low, because the malignant cells use up oxygen inside the tube, even on ice.',
      ),
      sources: ['utd'],
    },
    {
      text: text(
        'Кров на калій візьміть у пробірку з гепарином: його треба визначати у плазмі або цільній крові, а не в сироватці. Коли кров згортається в пробірці, бласти віддають калій, і результат стає хибно високим (псевдогіперкаліємія).',
        'Take the potassium sample into a heparin tube: it should be measured in plasma or whole blood, not in serum. As the blood clots in the tube the blasts release potassium and the result is falsely high (pseudohyperkalaemia).',
      ),
      sources: ['utd'],
    },
    {
      text: text(
        'Показники лізису пухлини: сечова кислота, калій, фосфат, кальцій, креатинін, сечовина, лактатдегідрогеназа. Визначте їх до початку лікування й записуйте діурез.',
        'Markers of tumour lysis: uric acid, potassium, phosphate, calcium, creatinine, urea, lactate dehydrogenase. Take them before treatment starts, and record the urine output.',
      ),
      sources: ['utd-tls'],
    },
    {
      text: text(
        'Згортання крові: протромбіновий час, активований частковий тромбопластиновий час, фібриноген, D-димер. Дисеміноване внутрішньосудинне згортання мають до 40 % хворих із гіперлейкоцитозом.',
        'Coagulation: prothrombin time, activated partial thromboplastin time, fibrinogen, D-dimer. Up to 40% of patients with hyperleukocytosis have disseminated intravascular coagulation.',
      ),
      sources: ['utd', 'utd-apl'],
    },
    {
      text: text(
        'Якщо з’явилися неврологічні симптоми, зробіть комп’ютерну томографію голови без контрасту або магнітно-резонансну томографію, бо ризик внутрішньочерепного крововиливу підвищений. Контраст у вену не вводьте: нирки вже під загрозою.',
        'For any new neurological symptom do a head CT without contrast, or an MRI, because the risk of intracranial bleeding is raised. Do not give intravenous contrast: the kidneys are already at risk.',
      ),
      sources: ['utd'],
    },
    {
      text: text(
        'При задишці зробіть знімок легень, при гарячці шукайте інфекцію.',
        'Image the chest when the patient is breathless, and look for infection when there is fever.',
      ),
      sources: ['utd'],
    },
  ],
  algorithm: [
    {
      id: 'recognise',
      title: text('Запідозріть лейкостаз і дійте одразу', 'Suspect leukostasis and act at once'),
      timing: text('негайно', 'at once'),
      actions: [
        {
          text: text(
            'Якщо у хворого на лейкемію високі лейкоцити й з’явилися задишка або неврологічні симптоми, думайте про лейкостаз і не зволікайте з лікуванням. В одному дослідженні, коли водночас були дихальна недостатність і ураження мозку, за тиждень померли 90 % хворих.',
            'If a patient with leukaemia has a high count and new breathlessness or neurological symptoms, think of leukostasis and do not put treatment off. In one report, when respiratory failure and neurological compromise came together, 90% of the patients died within a week.',
          ),
          sources: ['utd'],
        },
        {
          text: text(
            'Водночас шукайте інші причини цих симптомів. Особливо це важливо при гострій лімфобластній і хронічній лімфоцитарній лейкемії, де лейкостаз трапляється вкрай рідко.',
            'Look for other causes of these symptoms at the same time. This matters most in acute lymphoblastic and chronic lymphocytic leukaemia, where leukostasis is exceedingly rare.',
          ),
          sources: ['utd'],
        },
      ],
    },
    {
      id: 'support',
      title: text(
        'Захистіть нирки, запобігайте кровотечі й не згущуйте кров',
        'Protect the kidneys, prevent bleeding, do not thicken the blood',
      ),
      timing: text(
        'до початку хіміотерапії або одночасно з нею',
        'before chemotherapy or together with it',
      ),
      actions: [
        {
          text: text(
            'Почніть вводити рідину у вену, 2–3 л/м² на добу, щоб нирки встигали виводити продукти розпаду клітин. Калію й кальцію в розчинах не має бути, бо під час розпаду пухлини калій і фосфат у крові зростають, а кальцій із фосфатом випадає в осад. Діурез тримайте 80–100 мл/м² на годину. Стежте, чи немає перевантаження рідиною.',
            'Start intravenous fluids, 2–3 L/m² a day, so that the kidneys can clear the products of cell breakdown. The fluids must contain no potassium or calcium: as the tumour breaks down, potassium and phosphate rise, and calcium precipitates with phosphate. Keep the urine output at 80–100 mL/m² an hour. Watch for fluid overload.',
          ),
          sources: ['utd-tls'],
        },
        {
          text: text(
            'Дайте алопуринол або расбуриказу, щоб запобігти синдрому лізису пухлини. При гострій лейкемії з лейкоцитами від 100 × 10⁹/л ризик цього синдрому високий, і UpToDate надає перевагу расбуриказі. У нашому відділенні її немає, тому дають алопуринол, а якщо сечова кислота вже висока, раніше обговорюють діаліз. Докладно — на окремій сторінці про синдром лізису пухлини.',
            'Give allopurinol or rasburicase to prevent tumour lysis syndrome. In acute leukaemia with a count of 100 × 10⁹/L or more the risk is high and UpToDate prefers rasburicase. Our department has none, so allopurinol is given, and dialysis is discussed earlier if uric acid is already high. The separate page on tumour lysis syndrome has the details.',
          ),
          sources: ['utd', 'utd-tls'],
        },
        {
          text: text(
            'Переливайте тромбоцити профілактично, щоб їх було не менше ніж 30–40 × 10⁹/л, доки лейкоцити не знизяться і стан не стабілізується.',
            'Transfuse platelets prophylactically to keep them at or above 30–40 × 10⁹/L until the white cell count is down and the patient is stable.',
          ),
          sources: ['utd'],
        },
        {
          text: text(
            'Якщо анемія не дає симптомів, по змозі не переливайте еритроцити, доки лейкоцити суттєво не знизяться: переливання підвищує в’язкість крові й може спровокувати лейкостаз. Якщо анемія має симптоми і переливати треба, введіть одну дозу повільно, за кілька годин, або зробіть це під час лейкаферезу.',
            'If the anaemia causes no symptoms, avoid transfusing red cells whenever possible until the white cell count is well down: a transfusion makes the blood more viscous and can set leukostasis off. If the anaemia is symptomatic and a transfusion is needed, give a single unit slowly over several hours, or during leukapheresis.',
          ),
          sources: ['utd', 'eln'],
        },
        {
          text: text(
            'Якщо при дисемінованому внутрішньосудинному згортанні почалася серйозна кровотеча, а тромбоцитів менше ніж 50 × 10⁹/л, перелийте тромбоцити. При фібриногені нижче 1 г/л (100 мг/дл) можна дати кріопреципітат, щоб підняти його вище цієї межі. Якщо фібриноген вищий, а протромбіновий чи тромбопластиновий час і далі значно подовжений, можна перелити свіжозаморожену плазму.',
            'If disseminated intravascular coagulation causes serious bleeding and the platelets are below 50 × 10⁹/L, transfuse platelets. With fibrinogen below 1 g/L (100 mg/dL) cryoprecipitate can be given to bring it above that level. If fibrinogen is higher but the prothrombin or thromboplastin time stays markedly prolonged, fresh frozen plasma can be given.',
          ),
          sources: ['utd-dic'],
        },
        {
          text: text(
            'При гарячці й нейтропенії почніть антибіотики і продовжуйте, доки інфекцію не виключено.',
            'With fever and neutropenia start antibiotics and continue them until infection has been excluded.',
          ),
          sources: ['utd'],
        },
      ],
    },
    {
      id: 'type',
      title: text(
        'З’ясуйте, яка це лейкемія: від цього залежить лікування',
        'Find out which leukaemia it is: the treatment depends on it',
      ),
      timing: text('одночасно з попереднім кроком', 'alongside the previous step'),
      actions: [
        {
          text: text(
            'Поки тип лейкемії остаточно не встановлено, лейкоцити можна знижувати препаратом, який діє незалежно від типу, наприклад гідроксикарбамідом. Коли тип відомий, переходять до лікування саме цієї лейкемії.',
            'Until the type of leukaemia is settled, the count can be lowered with a drug that works whatever the type, for example hydroxycarbamide. Once the type is known, treatment for that leukaemia follows.',
          ),
          sources: ['asfa'],
        },
      ],
      branches: [
        {
          condition: text(
            'Підозра на гостру промієлоцитарну лейкемію',
            'Acute promyelocytic leukaemia suspected',
          ),
          actions: [
            {
              text: text(
                'Не робіть лейкаферез, тобто апаратне видалення лейкоцитів із крові: при цій лейкемії він може спричинити смертельну кровотечу.',
                'Do not use leukapheresis (removing white cells from the blood by machine): in this leukaemia it can precipitate a fatal bleed.',
              ),
              sources: ['utd', 'eln-apl'],
            },
          ],
          next: 'apl',
        },
        {
          condition: text(
            'Гостра мієлоїдна лейкемія або мієлоїдний бластний криз хронічної мієлоїдної лейкемії',
            'Acute myeloid leukaemia, or myeloid blast crisis of chronic myeloid leukaemia',
          ),
          actions: [
            {
              text: text(
                'При бластному кризі лейкостаз лікують так само, а коли діагноз підтверджено, додають інгібітор тирозинкінази BCR::ABL1.',
                'In blast crisis leukostasis is managed the same way, and a BCR::ABL1 tyrosine kinase inhibitor is added once the diagnosis is confirmed.',
              ),
              sources: ['utd'],
            },
          ],
          next: 'myeloid',
        },
        {
          condition: text(
            'Гостра лімфобластна, хронічна лімфоцитарна або хронічна фаза хронічної мієлоїдної лейкемії',
            'Acute lymphoblastic, chronic lymphocytic, or chronic-phase chronic myeloid leukaemia',
          ),
          actions: [
            {
              text: text(
                'Лейкостаз тут рідкісний, тож ще раз перевірте, чи немає іншої причини симптомів.',
                'Leukostasis is rare here, so check once more for another cause of the symptoms.',
              ),
              sources: ['utd'],
            },
          ],
          next: 'other',
        },
      ],
    },
    {
      id: 'myeloid',
      title: text(
        'Гостра мієлоїдна лейкемія: якнайшвидше почніть знижувати лейкоцити',
        'Acute myeloid leukaemia: start lowering the count as soon as possible',
      ),
      timing: text('без зволікання', 'without delay'),
      actions: [
        {
          text: text(
            'Найважливіше — швидко почати хіміотерапію. Додавати до неї лейкаферез, тобто видаляти лейкоцити з крові апаратом, UpToDate не радить: його дія коротка, а користь не доведено.',
            'What matters most is starting chemotherapy quickly. UpToDate suggests against adding leukapheresis, the removal of white cells by machine: the effect is short-lived and the benefit unproven.',
          ),
          grade: 'UpToDate 2C',
          sources: ['utd'],
        },
      ],
      branches: [
        {
          condition: text(
            'Хворий витримає інтенсивну індукційну хіміотерапію вже зараз',
            'Fit for intensive induction chemotherapy right now',
          ),
          actions: [
            {
              text: text(
                'Одразу починайте індукційну хіміотерапію: антрациклін (наприклад, даунорубіцин) і цитарабін тривалою інфузією. Вона суттєво знижує лейкоцити за 24 години, і швидшого способу немає.',
                'Start induction chemotherapy at once: an anthracycline (daunorubicin, for example) with infusional cytarabine. It lowers the count substantially within 24 hours, and nothing works faster.',
              ),
              sources: ['utd'],
            },
            {
              text: text(
                'Давати замість неї лише гідроксикарбамід не радять. Його можна дати перед нею або разом із нею.',
                'Hydroxycarbamide alone is not advised in its place. It can be given before induction or together with it.',
              ),
              sources: ['utd'],
            },
          ],
          next: 'after',
        },
        {
          condition: text(
            'Є симптоми лейкостазу, але індукційну хіміотерапію зараз почати не можна',
            'Leukostasis symptoms, but induction cannot start now',
          ),
          actions: [
            {
              text: text(
                'Організуйте терміновий лейкаферез і водночас дайте гідроксикарбамід 2–4 г всередину кожні 12–24 години (50–100 мг/кг на добу). Радять саме поєднання: лейкаферез діє швидко, але недовго, а гідроксикарбаміду потрібен час.',
                'Arrange urgent leukapheresis and give hydroxycarbamide 2–4 g by mouth every 12–24 hours (50–100 mg/kg a day) at the same time. The two together are suggested: leukapheresis is quick but brief, hydroxycarbamide needs time.',
              ),
              grade: 'UpToDate 2C',
              sources: ['utd'],
            },
            {
              text: text(
                'Якщо хворий не може приймати гідроксикарбамід всередину, замість нього можна дати цитарабін, загалом 1–2 г за одне або два введення, або антрациклін.',
                'If the patient cannot take hydroxycarbamide by mouth, cytarabine, 1–2 g in total in one or two doses, or an anthracycline can be given instead.',
              ),
              sources: ['utd'],
            },
            {
              text: text(
                'Не відкладайте ліки, що знижують лейкоцити, доки організовують лейкаферез.',
                'Do not hold back the drugs that lower the count while leukapheresis is being arranged.',
              ),
              sources: ['asfa', 'eln'],
            },
          ],
          next: 'after',
        },
        {
          condition: text(
            'Симптомів немає, а індукційну хіміотерапію зараз почати не можна',
            'No symptoms, and induction cannot start now',
          ),
          actions: [
            {
              text: text(
                'Дайте гідроксикарбамід 2–4 г всередину кожні 12–24 години (50–100 мг/кг на добу), або цитарабін, загалом 1–2 г за одне або два введення, або обидва препарати.',
                'Give hydroxycarbamide 2–4 g by mouth every 12–24 hours (50–100 mg/kg a day), or cytarabine 1–2 g in total in one or two doses, or both.',
              ),
              sources: ['utd'],
            },
            {
              text: text(
                'Лейкаферез хворому без симптомів не радять.',
                'Leukapheresis is not advised in a patient without symptoms.',
              ),
              grade: 'UpToDate 2C',
              sources: ['utd', 'eln'],
            },
            {
              text: text(
                'Лікування з венетоклаксом зазвичай відкладають, доки лейкоцити не стануть нижчими за 25 × 10⁹/л, щоб зменшити ризик синдрому лізису пухлини.',
                'Venetoclax-based treatment is generally put off until the count is below 25 × 10⁹/L, to lower the risk of tumour lysis syndrome.',
              ),
              sources: ['utd', 'eln', 'nccn-aml'],
            },
          ],
          next: 'after',
        },
      ],
    },
    {
      id: 'other',
      title: text(
        'Інші лейкемії: лікуйте саму хворобу',
        'Other leukaemias: treat the disease itself',
      ),
      actions: [],
      branches: [
        {
          condition: text('Гостра лімфобластна лейкемія', 'Acute lymphoblastic leukaemia'),
          actions: [
            {
              text: text(
                'Головні загрози — синдром лізису пухлини, порушення згортання й низькі тромбоцити, тому не пропускайте крок 2. Починайте індукційну хіміотерапію: лейкаферез для профілактики не має переваг над нею.',
                'The main threats are tumour lysis syndrome, coagulopathy and low platelets, so do not skip step 2. Start induction chemotherapy: prophylactic leukapheresis has no advantage over it.',
              ),
              sources: ['utd', 'asfa'],
            },
            {
              text: text(
                'Якщо лейкостаз усе ж є, його лікують негайно, як при гострій мієлоїдній лейкемії. Коли інші засоби не допомогли, можна обережно застосувати лейкаферез.',
                'If leukostasis is present after all, it is treated at once, as in acute myeloid leukaemia. When other measures fail, leukapheresis can be considered with caution.',
              ),
              sources: ['nccn-all'],
            },
          ],
          next: 'after',
        },
        {
          condition: text(
            'Хронічна фаза хронічної мієлоїдної лейкемії',
            'Chronic-phase chronic myeloid leukaemia',
          ),
          actions: [
            {
              text: text(
                'Дуже високі лейкоцити знижуйте гідроксикарбамідом, доки не почато інгібітор тирозинкінази.',
                'Lower a very high count with hydroxycarbamide until the tyrosine kinase inhibitor is started.',
              ),
              sources: ['nccn-cml'],
            },
            {
              text: text(
                'Лейкаферез потрібен рідко, при небезпечних симптомах: стійкому пріапізмі, задишці, транзиторній ішемічній атаці.',
                'Leukapheresis is rarely needed, only for dangerous symptoms: persistent priapism, shortness of breath, a transient ischaemic attack.',
              ),
              sources: ['nccn-cml'],
            },
          ],
          next: 'after',
        },
        {
          condition: text('Хронічна лімфоцитарна лейкемія', 'Chronic lymphocytic leukaemia'),
          actions: [
            {
              text: text(
                'Лише через високе число лімфоцитів, без симптомів лейкостазу, лікування не починають. Чіткої межі, вище якої треба змінювати тактику, немає.',
                'A high lymphocyte count alone, without symptoms of leukostasis, is not a reason to treat. There is no clear threshold above which management should change.',
              ),
              sources: ['utd', 'nccn-cll'],
            },
            {
              text: text(
                'Будьте уважніші до хворих із гіпертензією, атеросклерозом чи іншими чинниками серцево-судинного ризику.',
                'Be more alert in patients with hypertension, atherosclerosis or other cardiovascular risk factors.',
              ),
              sources: ['utd'],
            },
          ],
          next: 'after',
        },
      ],
    },
    {
      id: 'apl',
      title: text(
        'Гостра промієлоцитарна лейкемія: третиноїн одразу, без лейкаферезу',
        'Acute promyelocytic leukaemia: tretinoin at once, no leukapheresis',
      ),
      timing: text('щойно виникла підозра', 'as soon as it is suspected'),
      actions: [
        {
          text: text(
            'Дайте третиноїн одразу, щойно запідозрили цю лейкемію.',
            'Give tretinoin as soon as this leukaemia is suspected.',
          ),
          grade: 'ELN Ib–A',
          sources: ['eln-apl'],
        },
        {
          text: text(
            'Якщо лейкоцитів понад 10 × 10⁹/л, хіміотерапію починайте без зволікання, навіть коли молекулярний аналіз ще не готовий. До третиноїну додають ідарубіцин або даунорубіцин, самі чи з цитарабіном.',
            'With a count above 10 × 10⁹/L start chemotherapy without delay, even while the molecular result is pending. Idarubicin or daunorubicin, alone or with cytarabine, is added to tretinoin.',
          ),
          grade: 'ELN IV–C',
          sources: ['eln-apl'],
        },
        {
          text: text(
            'Якщо планують третиноїн із триоксидом миш’яку, лейкоцити можна знизити ідарубіцином 12 мг/м² або гемтузумабом озогаміцином 6–9 мг/м². У нашому відділенні триоксиду миш’яку немає.',
            'If tretinoin with arsenic trioxide is planned, the count can be lowered with idarubicin 12 mg/m² or gemtuzumab ozogamicin 6–9 mg/m². Our department has no arsenic trioxide.',
          ),
          grade: 'ELN IV–C',
          sources: ['eln-apl'],
        },
        {
          text: text(
            'Якщо лейкоцити значно зросли вже після початку третиноїну чи триоксиду миш’яку, можна додати гідроксикарбамід. При надзвичайно високих лейкоцитах можна дати ідарубіцин 12 мг/м² або гемтузумаб озогаміцин 6–9 мг/м².',
            'If the count rises markedly after tretinoin or arsenic trioxide was started, hydroxycarbamide can be added. For extreme counts idarubicin 12 mg/m² or gemtuzumab ozogamicin 6–9 mg/m² can be considered.',
          ),
          grade: 'ELN IV–C',
          sources: ['eln-apl'],
        },
        {
          text: text(
            'Доза гідроксикарбаміду в такому разі, всередину: 500 мг 4 рази на добу при лейкоцитах 10–50 × 10⁹/л, 1 г 4 рази на добу при лейкоцитах понад 50 × 10⁹/л. Коли лейкоцитів стане 10 × 10⁹/л або менше, дозу поступово зменшують.',
            'The hydroxycarbamide dose in this case, by mouth: 500 mg 4 times a day for a count of 10–50 × 10⁹/L, 1 g 4 times a day above 50 × 10⁹/L. Once the count is 10 × 10⁹/L or lower, taper the dose.',
          ),
          sources: ['ema-ato', 'eviq'],
        },
        {
          text: text(
            'Одразу виправляйте згортання переливаннями, щодня, а за потреби кілька разів на добу. Фібриноген тримайте вищим за 1,0–1,5 г/л (100–150 мг/дл), тромбоцити — вищими за 30–50 × 10⁹/л, міжнародне нормалізоване відношення (МНВ) — нижчим за 1,5.',
            'Correct the coagulation with transfusions straight away, daily or several times a day if needed. Keep fibrinogen above 1.0–1.5 g/L (100–150 mg/dL), platelets above 30–50 × 10⁹/L and the international normalised ratio (INR) below 1.5.',
          ),
          grade: 'ELN IIb–B',
          sources: ['eln-apl'],
        },
        {
          text: text(
            'Задишка, гарячка й затемнення в легенях після початку третиноїну можуть означати диференціаційний синдром. За найменшої підозри дайте дексаметазон 10 мг у вену двічі на добу.',
            'Breathlessness, fever and lung shadowing after tretinoin was started may mean differentiation syndrome. At the first suspicion give dexamethasone 10 mg intravenously twice a day.',
          ),
          grade: 'ELN IIa–B',
          sources: ['eln-apl', 'utd-apl'],
        },
      ],
    },
    {
      id: 'after',
      title: text(
        'Не послаблюйте нагляду, коли лейкоцити знизилися',
        'Do not relax once the count has come down',
      ),
      timing: text('щонайменше тиждень', 'for at least a week'),
      actions: [
        {
          text: text(
            'Ризик внутрішньочерепного крововиливу тримається щонайменше тиждень після зниження лейкоцитів, імовірно тому, що кров повертається в ушкоджені ділянки мозку. Тому ще кілька днів переливайте тромбоцити й виправляйте згортання.',
            'The risk of intracranial bleeding lasts at least a week after the count falls, perhaps because blood returns to damaged areas of the brain. So go on transfusing platelets and correcting the coagulation for several days.',
          ),
          sources: ['utd'],
        },
        {
          text: text(
            'Гідроксикарбамід при гострій мієлоїдній лейкемії давайте, доки лейкоцитів не стане 50 × 10⁹/л або менше, а тоді поступово зменшуйте дозу. Найбільшого ефекту він може досягти аж за 3–5 днів, тому дозу переглядайте щодня.',
            'In acute myeloid leukaemia continue hydroxycarbamide until the count is 50 × 10⁹/L or less, then taper it. The full effect may take 3–5 days, so review the dose daily.',
          ),
          sources: ['utd'],
        },
        {
          text: text(
            'Щойно стан хворого дозволить, переходьте до основного лікування лейкемії. Без хіміотерапії лейкоцити після лейкаферезу зазвичай знову зростають.',
            'As soon as the patient’s condition allows, move on to the definitive treatment of the leukaemia. Without chemotherapy the count usually rebounds after leukapheresis.',
          ),
          sources: ['utd'],
        },
      ],
    },
  ],
  drugs: [
    {
      name: text('Гідроксикарбамід (гідроксисечовина)', 'Hydroxycarbamide (hydroxyurea)'),
      dose: text(
        'UpToDate: 2–4 г всередину кожні 12–24 години, тобто 50–100 мг/кг на добу. Європейська мережа з лейкемії (ELN, 2022): до 50–60 мг/кг на добу. Лейкоцити зазвичай зменшуються щонайменше вдвічі за 24–48 годин. Гостра промієлоцитарна лейкемія, коли лейкоцити зростають на третиноїні чи триоксиді миш’яку: 500 мг 4 рази на добу при 10–50 × 10⁹/л, 1 г 4 рази на добу при понад 50 × 10⁹/л.',
        'UpToDate: 2–4 g by mouth every 12–24 hours, that is 50–100 mg/kg a day. European LeukemiaNet (ELN, 2022): up to 50–60 mg/kg a day. The count usually falls by at least half in 24–48 hours. Acute promyelocytic leukaemia with a count rising on tretinoin or arsenic trioxide: 500 mg 4 times a day at 10–50 × 10⁹/L, 1 g 4 times a day above 50 × 10⁹/L.',
      ),
      note: text(
        'Дозу рахуйте на фактичну масу тіла або на ідеальну, якщо вона менша. При кліренсі креатиніну нижче 60 мл/хв інструкція велить зменшити дозу вдвічі. Капсули ковтають цілими. Понад 4 г на добу кілька днів поспіль — ризик глибокого пригнічення кісткового мозку й виразок у роті. Препарат може хибно завищувати сечову кислоту, сечовину й лактат в аналізах.',
        'Base the dose on actual or ideal body weight, whichever is less. With a creatinine clearance below 60 mL/min the label halves the dose. Swallow the capsules whole. More than 4 g a day for several days risks severe myelosuppression and mouth ulcers. The drug can falsely raise uric acid, urea and lactate results.',
      ),
      sources: ['utd', 'eln', 'hydrea', 'ema-ato', 'eviq'],
      drugId: 'hydroxycarbamide',
    },
    {
      name: text(
        'Цитарабін коротким введенням, щоб знизити лейкоцити',
        'Cytarabine, short course to lower the count',
      ),
      dose: text(
        'UpToDate: загалом 1–2 г за одне або два введення. Американська настанова NCCN: 0,5–2 г.',
        'UpToDate: 1–2 g in total in one or two doses. The US guideline NCCN: 0.5–2 g.',
      ),
      note: text(
        'Для хворих, які не можуть приймати гідроксикарбамід або яким він не допоміг, і для тих, кому індукцію поки не можна почати. Доза вказана в грамах на людину, а не на м². Швидкості введення ці джерела не дають.',
        'For patients who cannot take hydroxycarbamide or in whom it failed, and for those who cannot start induction yet. The dose is in grams per patient, not per m². These sources give no infusion rate.',
      ),
      sources: ['utd', 'nccn-aml'],
      drugId: 'cytarabine',
    },
    {
      name: text('Індукція «7+3» з даунорубіцином', 'Induction “7+3” with daunorubicin'),
      dose: text(
        'Антрациклін і цитарабін тривалою інфузією. Дози й розклад рахує калькулятор.',
        'An anthracycline with infusional cytarabine. The calculator works out the doses and the schedule.',
      ),
      note: text(
        'Для хворих, які витримають інтенсивне лікування. Профілактику синдрому лізису пухлини почніть до індукції або разом із нею.',
        'For patients fit for intensive treatment. Start tumour lysis prophylaxis before induction or together with it.',
      ),
      sources: ['utd'],
      drugId: 'daunorubicin',
      regimenId: 'da-7-3',
    },
    {
      name: text(
        'Третиноїн при підозрі на гостру промієлоцитарну лейкемію',
        'Tretinoin for suspected acute promyelocytic leukaemia',
      ),
      dose: text(
        'Починають одразу, щойно виникла підозра. Дозу рахує калькулятор.',
        'Started as soon as the disease is suspected. The calculator works out the dose.',
      ),
      sources: ['eln-apl'],
      drugId: 'tretinoin',
      regimenId: 'atra-emergency',
    },
    {
      name: text('Расбуриказа', 'Rasburicase'),
      dose: text(
        '3 мг одноразово або 0,2 мг/кг у вену за 30 хвилин. Через 4–6 годин перевіряють сечову кислоту і, якщо вона лишається підвищеною, вводять ще одну дозу.',
        '3 mg once, or 0.2 mg/kg intravenously over 30 minutes. Uric acid is checked after 4–6 hours and another dose is given if it is still raised.',
      ),
      note: text(
        'У нашому відділенні її немає (станом на 23.12.2026). Протипоказана при дефіциті глюкозо-6-фосфатдегідрогенази, а також якщо раніше на неї були анафілаксія, тяжка алергія, гемоліз або метгемоглобінемія. Кров на сечову кислоту беріть в охолоджену пробірку й одразу кладіть на лід, інакше результат буде хибно низьким.',
        'Not available in our department (as of 23 December 2026). Contraindicated in glucose-6-phosphate dehydrogenase deficiency, or after earlier anaphylaxis, severe allergy, haemolysis or methaemoglobinaemia on it. Take the uric acid sample into a chilled tube and put it on ice at once, or the result will be falsely low.',
      ),
      sources: ['utd-tls'],
      drugId: 'rasburicase',
    },
    {
      name: text('Алопуринол', 'Allopurinol'),
      dose: text(
        '100 мг/м² всередину кожні 8 годин, не більше 800 мг на добу.',
        '100 mg/m² by mouth every 8 hours, up to 800 mg a day.',
      ),
      note: text(
        'Не прибирає сечової кислоти, яка вже накопичилася, а лише зменшує утворення нової. При гострому ураженні нирок дозу зменшують: до 200 мг на добу при кліренсі креатиніну 10–20 мл/хв і не більше 100 мг на добу при 3–10 мл/хв.',
        'It does not clear uric acid that has already built up, only reduces the making of more. In acute kidney injury the dose is reduced: to 200 mg a day at a creatinine clearance of 10–20 mL/min and to no more than 100 mg a day at 3–10 mL/min.',
      ),
      sources: ['utd-tls'],
      drugId: 'allopurinol',
    },
    {
      name: text('Дексаметазон при лейкостазі', 'Dexamethasone for leukostasis'),
      dose: null,
      note: text(
        'ELN 2022 згадує про користь за даними ретроспективних досліджень, але дози не дає. Доза 10 мг двічі на добу в алгоритмі стосується диференціаційного синдрому, а не лейкостазу.',
        'ELN 2022 mentions a benefit in retrospective studies but gives no dose. The 10 mg twice a day in the algorithm is for differentiation syndrome, not leukostasis.',
      ),
      sources: ['eln', 'eln-apl'],
      drugId: 'dexamethasone',
    },
  ],
  escalate: [
    {
      text: text(
        'Викличте реаніматолога, якщо наростає дихальна недостатність: може знадобитися штучна вентиляція легень. Про цілі лікування поговоріть із хворим якомога раніше.',
        'Call intensive care if respiratory failure progresses: mechanical ventilation may be needed. Discuss the goals of care with the patient early.',
      ),
      sources: ['utd'],
    },
    {
      text: text(
        'Зв’яжіться з центром, де роблять лейкаферез, якщо є симптоми лейкостазу, а індукцію зараз почати не можна. Процедура триває 4–5 годин і зазвичай потребує широкого центрального катетера.',
        'Contact a centre that does leukapheresis if there are symptoms of leukostasis and induction cannot start now. A session takes 4–5 hours and usually needs a large-bore central line.',
      ),
      sources: ['utd'],
    },
    {
      text: text(
        'Покличте нефролога, якщо попри лікування розвивається тяжке ураження нирок: може знадобитися діаліз.',
        'Call nephrology if severe kidney injury develops despite treatment: dialysis may be needed.',
      ),
      sources: ['utd-tls'],
    },
    {
      text: text(
        'Опромінення голови низькою дозою при неврологічних симптомах застосовують лише в деяких центрах. Його результатів ніхто не порівнював із результатами самої хіміотерапії. Дози UpToDate не наводить.',
        'Low-dose cranial irradiation for neurological symptoms is used only in some centres. Its results have not been compared with those of chemotherapy alone. UpToDate gives no dose.',
      ),
      sources: ['utd'],
    },
  ],
  avoid: [
    {
      text: text(
        'Не робіть лейкаферез при гострій промієлоцитарній лейкемії: він може посилити порушення згортання і спричинити смертельну кровотечу. Встановлення широкого катетера теж небезпечне, бо можливі тромбоз або кровотеча, що загрожує життю.',
        'Do not use leukapheresis in acute promyelocytic leukaemia: it can worsen the coagulopathy and precipitate a fatal bleed. Placing the large-bore line is dangerous too, as thrombosis or life-threatening bleeding can follow.',
      ),
      grade: 'ELN III–B',
      sources: ['utd', 'eln-apl', 'asfa'],
    },
    {
      text: text(
        'Не відкладайте хіміотерапію заради лейкаферезу.',
        'Do not delay chemotherapy for the sake of leukapheresis.',
      ),
      sources: ['asfa'],
    },
    {
      text: text(
        'Не переливайте еритроцити лише через низький гемоглобін, якщо хворий не має симптомів анемії. Якщо переливаєте, не робіть цього швидко.',
        'Do not transfuse red cells for a low haemoglobin alone when the patient has no symptoms of anaemia. If you do transfuse, do not do it fast.',
      ),
      sources: ['utd', 'eln'],
    },
    {
      text: text(
        'Уникайте діуретиків: зневоднення підвищує в’язкість крові й посилює лейкостаз.',
        'Avoid diuretics: dehydration makes the blood more viscous and worsens leukostasis.',
      ),
      sources: ['utd'],
    },
    {
      text: text(
        'Не вірте високому калію в сироватці, доки не перевірили його у плазмі з гепарином або в цільній крові.',
        'Do not trust a high serum potassium until it has been checked in heparinised plasma or whole blood.',
      ),
      sources: ['utd'],
    },
    {
      text: text(
        'Не вводьте внутрішньовенний контраст, поки ниркам загрожують лейкостаз, лізис пухлини й зневоднення.',
        'Do not give intravenous contrast while leukostasis, tumour lysis and dehydration threaten the kidneys.',
      ),
      sources: ['utd'],
    },
  ],
  monitoring: [
    {
      text: text(
        'При високому ризику синдрому лізису пухлини перевіряйте його показники кожні 4–6 годин після початку лікування. Коли лактатдегідрогеназа й сечова кислота нормалізуються, можна рідше.',
        'At high risk of tumour lysis syndrome check its markers every 4–6 hours after treatment starts. The checks can be spaced out as lactate dehydrogenase and uric acid return to normal.',
      ),
      sources: ['utd-tls'],
    },
    {
      text: text(
        'При гострій промієлоцитарній лейкемії згортання й тромбоцити перевіряйте щонайменше раз на добу, за потреби частіше.',
        'In acute promyelocytic leukaemia check coagulation and platelets at least once a day, more often if needed.',
      ),
      sources: ['eln-apl'],
    },
    {
      text: text(
        'Під час лейкаферезу стежте за кальцієм (його зв’язує цитрат), артеріальним тиском, місцем катетера й тромбоцитами: процедура видаляє їх разом із бластами.',
        'During leukapheresis watch the calcium (citrate binds it), blood pressure, the catheter site and the platelets, which are removed along with the blasts.',
      ),
      sources: ['utd'],
    },
    {
      text: text(
        'Лейкаферез повторюють щодня, якщо потрібно. При гострій мієлоїдній лейкемії його припиняють, коли симптоми минули або лейкоцитів менше ніж 50 × 10⁹/л, при гострій лімфобластній — коли симптоми минули або їх менше ніж 400 × 10⁹/л.',
        'Leukapheresis is repeated daily as needed. In acute myeloid leukaemia it stops when the symptoms resolve or the count is below 50 × 10⁹/L, in acute lymphoblastic leukaemia when they resolve or it is below 400 × 10⁹/L.',
      ),
      sources: ['asfa'],
    },
  ],
  remarks: [
    {
      text: text(
        'При гострій промієлоцитарній лейкемії, коли лейкоцити зростають на лікуванні, європейська інструкція до триоксиду миш’яку та eviQ ділять дозу гідроксикарбаміду за рівнем лейкоцитів: 2 г на добу при 10–50 × 10⁹/л і 4 г на добу при понад 50 × 10⁹/л. ELN 2019 називає 2 г на добу для всіх.',
        'In acute promyelocytic leukaemia with a count rising on treatment, the European label of arsenic trioxide and eviQ divide the hydroxycarbamide dose by the count: 2 g a day at 10–50 × 10⁹/L and 4 g a day above 50 × 10⁹/L. ELN 2019 names 2 g a day for all.',
      ),
      sources: ['ema-ato', 'eviq', 'eln-apl'],
    },
    {
      text: text(
        'Джерела дають різну дозу гідроксикарбаміду й різну мету. UpToDate радить 50–100 мг/кг на добу, доки лейкоцитів не стане 50 × 10⁹/л або менше. Європейська мережа з лейкемії (ELN, 2022) пише про дозу до 50–60 мг/кг на добу, щоб їх стало менше ніж 25 × 10⁹/л, передусім перед лікуванням азацитидином, децитабіном чи венетоклаксом.',
        'The hydroxycarbamide dose and target differ. UpToDate: 50–100 mg/kg a day until the count is 50 × 10⁹/L or less. European LeukemiaNet (ELN, 2022): up to 50–60 mg/kg a day to bring it below 25 × 10⁹/L, above all before azacitidine, decitabine or venetoclax.',
      ),
      sources: ['utd', 'eln'],
    },
    {
      text: text(
        'При лейкостазі ELN 2022 допускає негайно почати або гідроксикарбамід, або заплановану індукцію. UpToDate для тих, хто витримає індукцію, радить саме її.',
        'For leukostasis ELN 2022 accepts either hydroxycarbamide or the planned induction, started at once. UpToDate suggests induction for those who are fit for it.',
      ),
      sources: ['utd', 'eln'],
    },
    {
      text: text(
        'Джерела по-різному вказують, кому потрібен лейкаферез. UpToDate лишає його для хворих із симптомами, які не можуть одразу почати індукцію. ELN 2022 допускає його паралельно з хіміотерапією при лейкостазі. Американське товариство аферезу (ASFA, 2026) відносить його до категорії III, рівень 2B: оптимальну роль не встановлено, рішення приймають індивідуально.',
        'The sources place leukapheresis differently. UpToDate keeps it for symptomatic patients who cannot start induction promptly. ELN 2022 allows it in parallel with chemotherapy in leukostasis. The American Society for Apheresis (ASFA, 2026) puts it in category III, grade 2B: its optimum role is not established and the decision is individual.',
      ),
      sources: ['utd', 'eln', 'asfa'],
    },
    {
      text: text(
        'При гострій промієлоцитарній лейкемії UpToDate й ELN радять лейкаферезу не робити. Національна онкологічна мережа США (NCCN) теж не рекомендує його як звичайний захід, але допускає з обережністю, коли лейкостаз загрожує життю, а інше не допомогло.',
        'In acute promyelocytic leukaemia UpToDate and ELN advise against leukapheresis. The US National Comprehensive Cancer Network (NCCN) does not recommend it routinely either, but allows it with caution when leukostasis threatens life and other measures have failed.',
      ),
      sources: ['utd', 'eln-apl', 'nccn-aml'],
    },
    {
      text: text(
        'Один сеанс лейкаферезу знижує лейкоцити на 10–70 % за UpToDate і на 30–60 % за ASFA. Наскільки швидко вони знизяться в конкретного хворого, передбачити важко.',
        'One leukapheresis session lowers the count by 10–70% according to UpToDate and by 30–60% according to ASFA. How fast it falls in a given patient is hard to predict.',
      ),
      sources: ['utd', 'asfa'],
    },
    {
      text: text(
        'Про діуретики два розділи UpToDate кажуть різне. Розділ про лейкостаз радить їх уникати. Розділ про синдром лізису пухлини допускає їх, якщо інакше не вдається підтримати діурез, і забороняє при зневодненні.',
        'Two UpToDate topics differ on diuretics. The one on leukostasis says to avoid them. The one on tumour lysis syndrome allows them if urine output cannot be kept up otherwise, and forbids them in volume depletion.',
      ),
      sources: ['utd', 'utd-tls'],
    },
    {
      text: text(
        'Правило зменшувати гідроксикарбамід удвічі при порушеній функції нирок узято з інструкції до препарату Hydrea, де йдеться про початкову дозу 15 мг/кг на добу. Окремого правила для високих доз при лейкостазі прочитані джерела не дають.',
        'Halving the hydroxycarbamide dose in kidney disease comes from the Hydrea label, which speaks of a starting dose of 15 mg/kg a day. The sources read give no separate rule for the high doses used in leukostasis.',
      ),
      sources: ['hydrea', 'utd'],
    },
  ],
  links: [
    {
      label: text('Синдром лізису пухлини', 'Tumour lysis syndrome'),
      to: routes.emergency('tumor-lysis'),
    },
    {
      label: text('Гостра мієлоїдна лейкемія', 'Acute myeloid leukaemia'),
      to: routes.disease('aml'),
    },
    {
      label: text(
        'Гостра промієлоцитарна лейкемія та дисеміноване внутрішньосудинне згортання: що робити одразу',
        'Acute promyelocytic leukaemia and disseminated intravascular coagulation: what to do at once',
      ),
      to: routes.emergency('apl-coagulopathy'),
    },
    {
      label: text('Гостра промієлоцитарна лейкемія', 'Acute promyelocytic leukaemia'),
      to: routes.disease('apl'),
    },
    {
      label: text('Диференціаційний синдром', 'Differentiation syndrome'),
      to: routes.emergency('differentiation-syndrome'),
    },
    {
      label: text(
        'Синдром гіперв’язкості при моноклональному білку',
        'Hyperviscosity syndrome from a monoclonal protein',
      ),
      to: routes.emergency('hyperviscosity'),
    },
  ],
  articles: ['moz', 'uptodate', 'nccn', 'other'],
  sources: [
    {
      id: 'utd',
      name: 'UpToDate: Hyperleukocytosis and leukostasis in hematologic malignancies',
      url: 'https://www.uptodate.com/contents/hyperleukocytosis-and-leukostasis-in-hematologic-malignancies',
      checkedOn: '2026-12-21',
      updatedOn: '2026-05-28',
    },
    {
      id: 'eln',
      name: 'ELN 2022: Diagnosis and management of AML in adults (Blood 2022;140:1345)',
      url: 'https://ashpublications.org/blood/article/140/12/1345/485817/',
      checkedOn: '2026-12-21',
    },
    {
      id: 'asfa',
      name: 'ASFA 2026: Guidelines on the Use of Therapeutic Apheresis, Tenth Special Issue (J Clin Apher 2026;41:e70141)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13580465/',
      checkedOn: '2026-12-21',
      updatedOn: '2026-09-16',
    },
    {
      id: 'eln-apl',
      name: 'ELN 2019: Management of acute promyelocytic leukemia, updated recommendations',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6509567/',
      checkedOn: '2026-12-21',
    },
    {
      id: 'ema-ato',
      name: 'EMA product information: Trisenox (arsenic trioxide)',
      url: 'https://www.ema.europa.eu/en/documents/product-information/trisenox-epar-product-information_en.pdf',
      checkedOn: '2026-12-23',
    },
    {
      id: 'eviq',
      name: 'eviQ 1941: Acute promyelocytic leukaemia, standard risk induction, version 4 (archived copy of 5 December 2025)',
      url: 'https://web.archive.org/web/20251205083225/https://www.eviq.org.au/haematology-and-bmt/leukaemias/acute-promyelocytic-leukaemia/1941-standard-risk-chemotherapy-free-induction',
      checkedOn: '2026-12-23',
    },
    {
      id: 'utd-tls',
      name: 'UpToDate: Tumor lysis syndrome: Prevention and treatment',
      url: 'https://www.uptodate.com/contents/tumor-lysis-syndrome-prevention-and-treatment',
      checkedOn: '2026-12-21',
      updatedOn: '2026-09-29',
    },
    {
      id: 'utd-dic',
      name: 'UpToDate: Evaluation and management of disseminated intravascular coagulation (DIC) in adults',
      url: 'https://www.uptodate.com/contents/evaluation-and-management-of-disseminated-intravascular-coagulation-dic-in-adults',
      checkedOn: '2026-12-21',
      updatedOn: '2026-11-02',
    },
    {
      id: 'utd-apl',
      name: 'UpToDate: Initial treatment of acute promyelocytic leukemia in adults',
      url: 'https://www.uptodate.com/contents/initial-treatment-of-acute-promyelocytic-leukemia-in-adults',
      checkedOn: '2026-12-21',
      updatedOn: '2024-11-20',
    },
    {
      id: 'nccn-aml',
      name: 'NCCN Acute Myeloid Leukemia 5.2026',
      url: 'https://www.nccn.org/professionals/physician_gls/pdf/aml.pdf',
      checkedOn: '2026-12-21',
      updatedOn: '2026-07-15',
    },
    {
      id: 'nccn-cml',
      name: 'NCCN Chronic Myeloid Leukemia 2.2027',
      url: 'https://www.nccn.org/professionals/physician_gls/pdf/cml.pdf',
      checkedOn: '2026-12-21',
      updatedOn: '2026-07-10',
    },
    {
      id: 'nccn-all',
      name: 'NCCN Acute Lymphoblastic Leukemia 3.2026',
      url: 'https://www.nccn.org/professionals/physician_gls/pdf/all.pdf',
      checkedOn: '2026-12-21',
      updatedOn: '2026-09-17',
    },
    {
      id: 'nccn-cll',
      name: 'NCCN Chronic Lymphocytic Leukemia/Small Lymphocytic Lymphoma 1.2027',
      url: 'https://www.nccn.org/professionals/physician_gls/pdf/cll.pdf',
      checkedOn: '2026-12-21',
      updatedOn: '2026-08-20',
    },
    {
      id: 'hydrea',
      name: 'FDA label: Hydrea (hydroxyurea) capsules',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8d41152f-a98a-4abc-afdf-a909012434a0',
      checkedOn: '2026-12-21',
      updatedOn: '2025-09-17',
    },
  ],
}

export default entry
