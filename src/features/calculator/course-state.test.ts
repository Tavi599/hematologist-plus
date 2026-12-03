import { act, renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import type { z } from 'zod'

import { courseStateSchema } from '../../schemas/course-draft'
import { emptyPatientForm, todayIso } from '../../schemas/patient'
import { COURSE_FIELDS, initialCourseState, useCourseState, type CourseState } from './course-state'

/** The fields the course card validates, read off the schema itself. */
function schemaFields(): string[] {
  const shape = (courseStateSchema as unknown as z.ZodObject<z.ZodRawShape>).shape
  return Object.keys(shape)
}

describe('initialCourseState', () => {
  it('opens a course on today, with no patient and no regimen', () => {
    const state = initialCourseState()
    expect(state.courseSettings.startDate).toBe(todayIso())
    expect(state.courseSettings.cycleNumber).toBe(1)
    expect(state.courseSettings.bsaVariant).toBe('actual')
    expect(state.courseSettings.bsaM2).toBeNull()
    expect(state.patientForm).toEqual(emptyPatientForm())
    expect(state.customItems).toEqual([])
    expect(state.disabledIds).toEqual([])
    expect(state.manualRows).toEqual([])
    expect(state.drugPercent).toEqual({})
    expect(state.doseOverrideAmount).toEqual({})
    expect(Object.values(state.support).every((on) => on === false)).toBe(true)
    expect(state.infusionTherapy.on).toBe(false)
  })

  it('is a course the draft and the course card can hold', () => {
    const state = initialCourseState()
    // The draft and the card are both JSON on this device, so the round trip is the real one.
    const readBack = courseStateSchema.parse(JSON.parse(JSON.stringify(state)) as unknown)
    expect(readBack).toEqual(state)
  })

  it('gives every course its own lists, so one course never shows up in another', () => {
    const first = initialCourseState()
    const second = initialCourseState()
    first.disabledIds.push('r-chop-21.vincristine')
    first.variants.push('r-chop-21.rituximab#2')
    first.mesnaFor.push('chop.cyclophosphamide')
    first.patientForm.fullName = 'Петренко Іван Іванович'
    first.drugPercent['r-chop-21.vincristine'] = 75

    expect(second.disabledIds).toEqual([])
    expect(second.variants).toEqual([])
    expect(second.mesnaFor).toEqual([])
    expect(second.patientForm.fullName).toBe('')
    expect(second.drugPercent).toEqual({})
  })
})

describe('COURSE_FIELDS', () => {
  it('names every field the course card validates, and each one once', () => {
    expect([...COURSE_FIELDS].sort()).toEqual(schemaFields().sort())
    expect(new Set(COURSE_FIELDS).size).toBe(COURSE_FIELDS.length)
  })
})

describe('useCourseState', () => {
  it('starts from the course it is given — a draft the physician left behind', () => {
    const restored: CourseState = {
      ...initialCourseState(),
      courseSettings: { ...initialCourseState().courseSettings, startDate: '2026-10-20' },
      disabledIds: ['chop.doxorubicin'],
    }
    const { result } = renderHook(() => useCourseState(restored))
    expect(result.current.state).toBe(restored)
  })

  it('has one setter per field, and nothing else', () => {
    const { result } = renderHook(() => useCourseState(initialCourseState()))
    expect(Object.keys(result.current.set).sort()).toEqual([...COURSE_FIELDS].sort())
    expect(Object.values(result.current.set).every((fn) => typeof fn === 'function')).toBe(true)
  })

  it('a setter takes a value and leaves every other field as it was', () => {
    const { result } = renderHook(() => useCourseState(initialCourseState()))
    const before = result.current.state

    act(() => result.current.set.disabledIds(['chop.vincristine']))

    expect(result.current.state.disabledIds).toEqual(['chop.vincristine'])
    expect(result.current.state).not.toBe(before)
    expect(result.current.state.patientForm).toBe(before.patientForm)
    expect(result.current.state.courseSettings).toBe(before.courseSettings)
    expect(result.current.state.manualRows).toBe(before.manualRows)
    expect(before.disabledIds).toEqual([])
  })

  it('a setter takes an updater and is handed the field as it stands', () => {
    const { result } = renderHook(() => useCourseState(initialCourseState()))

    act(() => result.current.set.variants((previous) => [...previous, 'chop.rituximab#2']))
    act(() => result.current.set.variants((previous) => [...previous, 'chop.rituximab#3']))

    expect(result.current.state.variants).toEqual(['chop.rituximab#2', 'chop.rituximab#3'])
  })

  it('an updater sees what a setter called just before it has written', () => {
    const { result } = renderHook(() => useCourseState(initialCourseState()))

    // Both in one act: a setter that captured the state of its own render, or one handed the
    // pristine field, would lose the write made just before it.
    act(() => {
      result.current.set.disabledIds(['chop.doxorubicin'])
      result.current.set.drugPercent((previous) => ({ ...previous, 'chop.vincristine': 75 }))
      result.current.set.drugPercent((previous) => ({ ...previous, 'chop.doxorubicin': 50 }))
      result.current.set.courseSettings((previous) => ({ ...previous, cycleNumber: 2 }))
    })

    expect(result.current.state.disabledIds).toEqual(['chop.doxorubicin'])
    expect(result.current.state.drugPercent).toEqual({
      'chop.vincristine': 75,
      'chop.doxorubicin': 50,
    })
    expect(result.current.state.courseSettings.cycleNumber).toBe(2)
  })

  it('keeps the same setters across renders, so a row is not re-rendered for a new function', () => {
    const { result, rerender } = renderHook(() => useCourseState(initialCourseState()))
    const set = result.current.set
    const setDisabled = result.current.set.disabledIds

    rerender()
    act(() => result.current.set.disabledIds(['chop.prednisolone']))

    expect(result.current.set).toBe(set)
    expect(result.current.set.disabledIds).toBe(setDisabled)
  })

  it('replaces the whole course at once, as reading a card back does', () => {
    const { result } = renderHook(() => useCourseState(initialCourseState()))
    const fromCard: CourseState = {
      ...initialCourseState(),
      courseSettings: { ...initialCourseState().courseSettings, startDate: '2026-11-02' },
      drugPercent: { 'chop.vincristine': 50 },
    }

    act(() => result.current.setState(fromCard))

    expect(result.current.state).toBe(fromCard)
  })

  it('keeps the course the physician is working on when it is re-rendered with another one', () => {
    const draft = initialCourseState()
    const { result, rerender } = renderHook(({ initial }) => useCourseState(initial), {
      initialProps: { initial: draft },
    })

    act(() => result.current.set.disabledIds(['chop.doxorubicin']))
    rerender({ initial: initialCourseState() })

    expect(result.current.state.disabledIds).toEqual(['chop.doxorubicin'])
  })

  it('leaves the pristine course untouched, so the next one starts empty', () => {
    const pristine = JSON.parse(JSON.stringify(initialCourseState())) as CourseState
    const { result } = renderHook(() => useCourseState(initialCourseState()))

    act(() => {
      result.current.set.support((previous) => ({ ...previous, antiviral: true }))
      result.current.set.infusionTherapy((previous) => ({ ...previous, on: true }))
      result.current.set.header((previous) => ({ ...previous, department: 'ОГНТ-1' }))
    })

    expect(result.current.state.support.antiviral).toBe(true)
    expect(initialCourseState()).toEqual({
      ...pristine,
      courseSettings: { ...pristine.courseSettings, startDate: todayIso() },
    })
  })
})
