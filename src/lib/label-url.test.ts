import { describe, expect, it } from 'vitest'

import { likiControlUrl, readableUrl } from './label-url'

const id = '6DA2101BEEC0C22742258DFF0052ED38'
const base = `https://www.drlz.com.ua/ibp/lz_www.nsf/id/${id}`

describe('readableUrl', () => {
  it('leads to the page of a label that a browser would only download', () => {
    expect(readableUrl(`http://www.drlz.com.ua/ibp/lz_www.nsf/id/${id}/$file/А Б_612.mht`)).toBe(
      base,
    )
  })

  it('keeps a PDF, over https', () => {
    expect(readableUrl(`http://www.drlz.com.ua/ibp/lz_www.nsf/id/${id}/$file/a.pdf`)).toBe(
      `${base}/$file/a.pdf`,
    )
  })

  it('leaves any other address alone', () => {
    expect(readableUrl('https://example.org/a.mht')).toBe('https://example.org/a.mht')
  })
})

describe('likiControlUrl', () => {
  const query = (trade: string) => decodeURIComponent(likiControlUrl(trade).split('?')[1]!)

  it('searches the trade name up to the sign its search may not find', () => {
    expect(query('АБІРАТЕРОН КРКА')).toBe('АБІРАТЕРОН КРКА')
    expect(query('ІНФЛУВАК® ТЕТРА / INFLUVAC® TETRA')).toBe('ІНФЛУВАК')
  })

  it('never sends a query too short to search', () => {
    expect(query('L®-АЛАНІН')).toBe('L®-АЛАНІН')
  })
})
