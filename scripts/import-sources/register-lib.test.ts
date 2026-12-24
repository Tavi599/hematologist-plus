import { describe, expect, it } from 'vitest'

import {
  amendNationalList,
  brandName,
  currentProducts,
  groupProducts,
  packOf,
  parseCsv,
  parseNationalList,
  type CsvRow,
} from './register-lib'

const row = (over: CsvRow): CsvRow => ({
  'Торгівельне найменування': 'ТЕСТ',
  'Міжнародне непатентоване найменування': 'Apixaban',
  'Форма випуску': 'таблетки по 5 мг; по 10 таблеток у блістері',
  'Склад (діючі)': '1 таблетка містить апіксабану 5 мг',
  'Фармакотерапевтична група': 'Антитромботичні засоби.',
  'Код АТС 1': 'B01AF02',
  'Тип МНН': 'Моно',
  'Дата закінчення': 'необмежений',
  'Дострокове припинення': 'Ні',
  'Гомеопатичний ЛЗ': 'Ні',
  ...over,
})
const products = (...rows: CsvRow[]) => currentProducts(rows, '2026-12-24').products

describe('register import', () => {
  it('reads quoted fields with separators, quotes and line breaks in them', () => {
    expect(parseCsv('"A";"B"\r\n"x;1";"він ""сказав""\nдва"\r\n')).toEqual([
      { A: 'x;1', B: 'він "сказав" два' },
    ])
  })

  it('leaves out substances, bulk and what is no longer registered, and keeps a later end', () => {
    const { products: kept, skipped } = currentProducts(
      [
        row({ 'Форма випуску': 'порошок (субстанція) у пакетах' }),
        row({ 'Форма випуску': 'таблетки in bulk: № 1000 у пакетах' }),
        row({ 'Дата закінчення': '01.01.2026' }),
        row({
          'Дострокове припинення': 'Так',
          'Дострокове припинення: останній день дії': '01.02.2026',
        }),
        row({
          'Торгівельне найменування': 'ЧИННИЙ',
          'Дострокове припинення': 'Так',
          'Дострокове припинення: останній день дії': '01.02.2027',
        }),
      ],
      '2026-12-24',
    )
    expect(kept.map((product) => product.trade)).toEqual(['ЧИННИЙ'])
    expect(Object.values(skipped).reduce((sum, count) => sum + count, 0)).toBe(4)
  })

  it('takes a pack only when the form and the composition state one amount', () => {
    const pack = (over: CsvRow) => packOf(products(row(over))[0]!)
    expect(pack({})).toEqual({ form: 'tablet', amount: 5 })
    expect(pack({ 'Склад (діючі)': '1 таблетка містить апіксабану 10 мг' })).toBeNull()
    expect(pack({ 'Тип МНН': 'Комбінований' })).toBeNull()
    expect(
      pack({
        'Форма випуску': "розчин для ін'єкцій, 20 мг/мл, по 2 мл в ампулі; по 5 ампул",
        'Склад (діючі)': '1 мл розчину містить 20 мг речовини',
      }),
    ).toEqual({ form: 'ampoule', amount: 40, volume: 2 })
    expect(pack({ 'Форма випуску': 'крем 1 % по 15 г у тубі' })).toBeNull()
  })

  it('gives no packs to a substance also sold by units of activity', () => {
    const { drugs } = groupProducts(
      products(row({}), row({ 'Форма випуску': "розчин для ін'єкцій, 5000 МО/мл у флаконі" })),
      [],
      [],
    )
    expect(drugs[0]!.packs).toEqual([])
  })

  it('keeps a liposomal drug apart from the plain one', () => {
    const { drugs } = groupProducts(
      products(
        row({
          'Торгівельне найменування': 'ДОПОЛО',
          'Міжнародне непатентоване найменування': 'Doxorubicin',
          'Форма випуску': 'концентрат для розчину для інфузій, ліпосомальний, 2 мг/мл',
        }),
        row({
          'Торгівельне найменування': 'ДОКСОРУБІЦИН-ВІСТА',
          'Міжнародне непатентоване найменування': 'Doxorubicin',
        }),
      ),
      [],
      [
        { id: 'doxorubicin', name: { uk: 'Доксорубіцин', en: 'Doxorubicin' } },
        {
          id: 'doxorubicin-liposomal',
          name: { uk: 'Доксорубіцин ліпосомальний', en: 'Liposomal doxorubicin' },
        },
      ],
    )
    expect(drugs.map((drug) => [drug.card, drug.brands])).toEqual([
      ['doxorubicin', ['Доксорубіцин-Віста']],
      ['doxorubicin-liposomal', ['Дополо']],
    ])
  })

  it('joins a name of the National List split over two rows', () => {
    expect(
      parseNationalList([
        ['II. Група', null],
        ['Лідокаїн (Lidocaine)*', "ін'єкції: 1 %"],
        [null, 'гель: 2 %'],
        ['Фактор коагуляції крові VIII', 'порошок: 250 МО'],
        ['(Coagulation factor VIII)', null],
      ]),
    ).toEqual([
      { uk: 'Лідокаїн', en: 'Lidocaine', forms: ["ін'єкції: 1 %", 'гель: 2 %'] },
      {
        uk: 'Фактор коагуляції крові VIII',
        en: 'Coagulation factor VIII',
        forms: ['порошок: 250 МО'],
      },
    ])
  })

  it('never gives the forms of a name it cannot read to the drug above it', () => {
    const list = parseNationalList([
      ['Каптоприл (Captopril)', 'таблетки: 25 мг'],
      ['Інсулін людини (Insulin (human)', 'розчин: 100 МО/мл'],
      ['Міфепристон (Mifepristone) / Мізопростол (Misoprostol)', 'таблетки: 200 мг'],
      ['Формотерол + Будесонід (Formoterol + Вudesonide)', 'порошок: 4,5 мкг/160 мкг'],
      ['Алопуринол (Allopurinol)', 'таблетки: 100 мг'],
      [
        'Повністю трансретиноєва кислота (All-trans retinoid acid (ATRA)* Третиноїн (Tretinoin)*',
        'капсули: 10 мг',
      ],
    ])
    expect(list.map(({ en, forms }) => [en, forms])).toEqual([
      ['Captopril', ['таблетки: 25 мг']],
      ['Insulin (human)', ['розчин: 100 МО/мл']],
      ['Mifepristone', ['таблетки: 200 мг']],
      ['Misoprostol', ['таблетки: 200 мг']],
      ['Formoterol + Budesonide', ['порошок: 4,5 мкг/160 мкг']],
      ['Allopurinol', ['таблетки: 100 мг']],
      ['Tretinoin', ['капсули: 10 мг']],
    ])
  })

  it('lays a resolution over the list and refuses to replace a line that is not there', () => {
    const list = [{ uk: 'Лізиноприл', en: 'Lisinopril', forms: ['5 мг', '10 мг'] }]
    expect(
      amendNationalList(list, [
        { uk: 'Лізиноприл', en: 'Lisinopril', forms: ['5 мг; 20 мг'], replaces: ['5 мг'] },
        { uk: 'Раміприл', en: 'Ramipril', forms: ['2,5 мг'] },
      ]),
    ).toEqual([
      { uk: 'Лізиноприл', en: 'Lisinopril', forms: ['10 мг', '5 мг; 20 мг'] },
      { uk: 'Раміприл', en: 'Ramipril', forms: ['2,5 мг'] },
    ])
    expect(() =>
      amendNationalList(list, [
        { uk: 'Лізиноприл', en: 'Lisinopril', forms: ['x'], replaces: ['40 мг'] },
      ]),
    ).toThrow('40 мг')
  })

  it('files amoxicillin with clavulanic acid under the name the register has for it', () => {
    const { drugs } = groupProducts(
      products(
        row({
          'Торгівельне найменування': 'АУГМЕНТИН',
          'Міжнародне непатентоване найменування': 'Amoxicillin and beta-lactamase inhibitor',
        }),
      ),
      [
        {
          uk: 'Амоксицилін + Клавуланова кислота',
          en: 'Amoxicillin + Clavulanic acid',
          forms: ['x'],
        },
      ],
      [],
    )
    expect(drugs).toHaveLength(1)
    expect(drugs[0]).toMatchObject({ national: true, brands: ['Аугментин'] })
  })

  it('writes a brand as a name', () => {
    expect(brandName('ЕЛІКВІС®')).toBe('Еліквіс')
    expect(brandName('АПІКСАБАН-ТЕВА')).toBe('Апіксабан-Тева')
  })
})
