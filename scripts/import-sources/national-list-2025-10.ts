import type { NationalAmendment } from './register-lib'

/**
 * Resolution of the Cabinet of Ministers No 1268 of 08.10.2025, laid over the open-data edition of
 * March 2025, which it amends. Copied by hand from
 * https://www.kmu.gov.ua/storage/app/uploads/public/68e/7d2/d36/68e7d2d36aa85026520954.pdf
 * Drop this file once the ministry publishes a dataset that already holds these positions.
 */
export const NATIONAL_LIST_2025_10: NationalAmendment[] = [
  {
    uk: 'Каспофунгін',
    en: 'Caspofungin',
    forms: ['ліофілізат/порошок для розчину для інфузій: 50 мг; 70 мг (у вигляді солі)'],
  },
  {
    uk: 'Лізиноприл + Гідрохлортіазид',
    en: 'Lisinopril + Hydrochlorothiazide',
    forms: ['таблетки: 10 мг/12,5 мг; 20 мг/12,5 мг; 20 мг/25 мг'],
    replaces: ['таблетки: 10 мг/12,5 мг; 20 мг/12,5 мг'],
  },
  {
    uk: 'Телмісартан + Гідрохлортіазид',
    en: 'Telmisartan + Hydrochlorothiazide',
    forms: ['таблетки: 40 мг/12,5 мг; 80 мг/12,5 мг; 80 мг/25 мг; 80 мг/2,5 мг'],
    replaces: ['таблетки: 40 мг/12,5 мг; 80 мг/12,5 мг; 80 мг/25 мг'],
  },
  { uk: 'Лерканідипін', en: 'Lercanidipine', forms: ['таблетки: 10 мг; 20 мг'] },
  {
    uk: 'Периндоприл',
    en: 'Perindopril',
    forms: ['таблетки: 2 мг; 2,5 мг; 4 мг; 5 мг; 8 мг; 10 мг'],
  },
  { uk: 'Раміприл', en: 'Ramipril', forms: ['таблетки: 2,5 мг; 5 мг; 10 мг'] },
  { uk: 'Лізиноприл', en: 'Lisinopril', forms: ['таблетки: 2,5 мг; 5 мг; 10 мг; 20 мг'] },
  {
    uk: 'Лізиноприл + Амлодипін',
    en: 'Lisinopril + Amlodipine',
    forms: [
      'таблетки: 5 мг/5 мг; 10 мг/5 мг; 20 мг/5 мг; 5 мг/10 мг; 5 мг/20 мг; 20 мг/10 мг; 10 мг/20 мг',
    ],
  },
  {
    uk: 'Периндоприл + Амлодипін',
    en: 'Perindopril + Amlodipine',
    forms: [
      'таблетки: 4 мг/5 мг; 8 мг/10 мг; 4 мг/10 мг; 5 мг/5 мг; 5 мг/10 мг; 8 мг/5 мг; 10 мг/5 мг; 10 мг/10 мг',
    ],
  },
  {
    uk: 'Раміприл + Амлодипін',
    en: 'Ramipril + Amlodipine',
    forms: ['капсули: 2,5 мг/2,5 мг; 5 мг/5 мг; 5 мг/10 мг; 10 мг/10 мг; 10 мг/5 мг'],
  },
  {
    uk: 'Олмесартан медоксоміл + Амлодипін',
    en: 'Olmesartan medoxomil + Amlodipine',
    forms: ['таблетки: 20 мг/5 мг; 40 мг/10 мг; 40 мг/5 мг'],
  },
  {
    uk: 'Валсартан + Амлодипін',
    en: 'Valsartan + Amlodipine',
    forms: ['таблетки: 80 мг/5 мг; 160 мг/10 мг; 160 мг/5 мг'],
  },
  {
    uk: 'Еналаприл + Гідрохлортіазид',
    en: 'Enalapril + Hydrochlorothiazide',
    forms: ['таблетки: 10 мг/25 мг; 5 мг/12,5 мг; 10 мг/12,5 мг; 20 мг/12,5 мг'],
  },
  {
    uk: 'Периндоприл + Індапамід',
    en: 'Perindopril + Indapamide',
    forms: ['таблетки: 8 мг/2,5 мг; 4 мг/1,25 мг; 2 мг/0,625 мг; 10 мг/2,5 мг; 5 мг/1,25 мг'],
  },
  {
    uk: 'Раміприл + Гідрохлортіазид',
    en: 'Ramipril + Hydrochlorothiazide',
    forms: ['таблетки: 2,5 мг/12,5 мг; 5 мг/25 мг; 5 мг/12,5 мг; 10 мг/12,5 мг; 10 мг/25 мг'],
  },
  {
    uk: 'Ірбесартан + Гідрохлортіазид',
    en: 'Irbesartan + Hydrochlorothiazide',
    forms: ['таблетки: 150 мг/12,5 мг; 300 мг/12,5 мг'],
  },
  {
    uk: 'Лозартан + Гідрохлортіазид',
    en: 'Losartan + Hydrochlorothiazide',
    forms: ['таблетки: 50 мг/12,5 мг; 100 мг/25 мг; 100 мг/12,5 мг'],
  },
  {
    uk: 'Олмесартан медоксоміл + Гідрохлортіазид',
    en: 'Olmesartan medoxomil + Hydrochlorothiazide',
    forms: ['таблетки: 20 мг/12,5 мг; 20 мг/25 мг; 40 мг/12,5 мг; 40 мг/25 мг'],
  },
  {
    uk: 'Валсартан + Гідрохлортіазид',
    en: 'Valsartan + Hydrochlorothiazide',
    forms: ['таблетки: 80 мг/12,5 мг; 160 мг/12,5 мг; 160 мг/25 мг; 320 мг/12,5 мг; 320 мг/25 мг'],
  },
  {
    uk: 'Кандесартан + Гідрохлортіазид',
    en: 'Candesartan + Hydrochlorothiazide',
    forms: ['таблетки: 16 мг/12,5 мг; 32 мг/12,5 мг; 32 мг/25 мг; 8 мг/12,5 мг'],
  },
  {
    uk: 'Олмесартан медоксоміл',
    en: 'Olmesartan medoxomil',
    forms: ['таблетки: 10 мг; 20 мг; 40 мг'],
  },
  { uk: 'Каптоприл', en: 'Captopril', forms: ['таблетки: 12,5 мг; 25 мг; 50 мг'] },
  { uk: 'Кандесартан', en: 'Candesartan', forms: ['таблетки: 4 мг; 8 мг; 16 мг; 32 мг'] },
  { uk: 'Телмісартан', en: 'Telmisartan', forms: ['таблетки: 20 мг; 40 мг; 80 мг'] },
  { uk: 'Валсартан', en: 'Valsartan', forms: ['таблетки: 40 мг; 80 мг; 160 мг; 320 мг'] },
  { uk: 'Ірбесартан', en: 'Irbesartan', forms: ['таблетки: 75 мг; 150 мг; 300 мг'] },
  {
    uk: 'Аторвастатин',
    en: 'Atorvastatin',
    forms: ['таблетки: 10 мг; 20 мг; 30 мг; 40 мг; 60 мг; 80 мг'],
  },
  {
    uk: 'Октреотид',
    en: 'Octreotide',
    forms: [
      "розчин для ін'єкцій (інфузій): 0,05 мг/мл; 0,1 мг/мл; 0,5 мг/мл (у вигляді ацетату) по 1 мл в ампулі",
    ],
  },
  {
    uk: 'Оланзапін',
    en: 'Olanzapine',
    forms: ['таблетки: 2,5 мг; 5 мг; 10 мг; 15 мг; 20 мг'],
    replaces: ['таблетки: 5 мг; 10 мг; 15 мг; 20 мг'],
  },
]
