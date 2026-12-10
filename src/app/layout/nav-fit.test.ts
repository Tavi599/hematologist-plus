import { describe, expect, it } from 'vitest'

import { fitCount } from './nav-fit'

describe('fitCount', () => {
  it('shows every link when they all fit, with no room kept for the button', () => {
    expect(fitCount([100, 100, 100], 4, 50, 308)).toBe(3)
  })

  it('keeps room for the button once a link does not fit', () => {
    expect(fitCount([100, 100, 100], 4, 50, 307)).toBe(2)
    expect(fitCount([100, 100, 100], 4, 50, 257)).toBe(1)
  })

  it('leaves only the button when not even one link fits', () => {
    expect(fitCount([100, 100], 4, 50, 120)).toBe(0)
  })
})
