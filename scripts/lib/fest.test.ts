import { describe, expect, it } from 'vitest'

import { correctText, missingSentences, parseFest, translateText } from './fest'

const entry = (status: string) => `<OppfInteraksjon><Id>ID_OUT</Id>
  <Tidspunkt>2024-02-06T00:00:00</Tidspunkt><Status V="${status}" DN="x" />
  <Interaksjon><Id>ID_IN</Id><Relevans V="1" DN="Bør unngås" />
  <KliniskKonsekvens>Økt nivå (&gt;5 ganger).</KliniskKonsekvens>
  <Kildegrunnlag V="4" DN="Indirekte data" />
  <Handtering>Dosetilpasning: Unngå. Mål nivå.
</Handtering>
  <Substansgruppe><Substans><Atc V="L01AA01" DN="A" /></Substans></Substansgruppe>
  <Substansgruppe><Substans><Atc V="J02AC03" DN="B" /></Substans>
  <Substans><Atc V="J02AC04" DN="C" /></Substans></Substansgruppe>
  </Interaksjon></OppfInteraksjon>`
const xml = (...entries: string[]) => `<KatInteraksjon>${entries.join('')}</KatInteraksjon>`

describe('FEST', () => {
  it('reads an assessed interaction with both sides', () => {
    expect(parseFest(xml(entry('A')))).toEqual([
      {
        id: 'ID_IN',
        date: '2024-02-06',
        level: '1',
        effect: 'Økt nivå (>5 ganger).',
        mechanism: undefined,
        action: 'Dosetilpasning: Unngå. Mål nivå.',
        evidence: 'Indirekte data',
        sides: [['L01AA01'], ['J02AC03', 'J02AC04']],
      },
    ])
  })

  it('leaves out withdrawn entries and drugs only listed as not assessed', () => {
    const notAssessed =
      '<OppfInteraksjon><Id>x</Id><Status V="A" /><InteraksjonIkkeVurdert /></OppfInteraksjon>'
    expect(parseFest(xml(entry('U'), notAssessed))).toEqual([])
  })

  it('translates sentence by sentence and names every one that is missing', () => {
    const known = new Map([['Unngå.', 'Уникати.']])
    const text = 'Dosetilpasning: Unngå. Mål nivå.'
    expect(missingSentences(text, known)).toEqual(['Mål nivå.'])
    known.set('Mål nivå.', 'Виміряти рівень.')
    expect(translateText(text, known)).toBe('Доза: Уникати. Виміряти рівень.')
  })

  it('corrects one field of one record and stops when the mistake is gone', () => {
    const corrections = { 'fest.a': { action: ['ідарубіцину', 'епірубіцину'] as [string, string] } }
    expect(correctText('fest.a', 'action', 'Рівень ідарубіцину.', corrections)).toBe(
      'Рівень епірубіцину.',
    )
    expect(correctText('fest.a', 'effect', 'Рівень ідарубіцину.', corrections)).toBe(
      'Рівень ідарубіцину.',
    )
    expect(correctText('fest.b', 'action', 'Рівень.', corrections)).toBe('Рівень.')
    expect(() => correctText('fest.a', 'action', 'Рівень.', corrections)).toThrow('no longer has')
  })
})
