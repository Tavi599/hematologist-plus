import { act, fireEvent, screen, within } from '@testing-library/react'
import { Link } from 'react-router'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { demoCatalog } from '../../lib/catalog.fixture'
import { initialCourseState } from '../../features/calculator/course-state'
import { courseCard } from '../../lib/course-draft'
import i18n from '../../lib/i18n'
import { renderWithProviders } from '../../test/render'
import { CalculatorPage } from './CalculatorPage'

const fetch = vi.hoisted(() => ({ fetchTable: vi.fn() }))
vi.mock('../../lib/catalog-source', () => ({ catalogFetcher: fetch.fetchTable }))

/** 180 cm × 80 kg → BSA exactly 2.0 m², so the demo regimen gives round doses. */
async function fillPatient() {
  const set = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  await act(async () => {
    set('Вік, років', '60')
    set('Зріст, см', '180')
    set('Вага, кг', '80')
    set('Креатинін', '88,4')
    // The sex is never assumed: without a choice there is no clearance.
    fireEvent.click(screen.getByText('Чоловіча'))
  })
}

/** The disease page links to the calculator with the regimen in the URL. */
const REGIMEN_ROUTE = { route: '/calculator?regimen=r-chop-21' }

// The whole page with an hour strip under every drug: under coverage on a busy runner a test here
// takes close to the default 20 s.
describe('CalculatorPage', { timeout: 60_000 }, () => {
  beforeEach(async () => {
    // Each test opens a calculator nobody has worked in: the draft of the previous one is gone.
    window.localStorage.clear()
    await act(() => i18n.changeLanguage('uk'))
    const catalog = demoCatalog()
    fetch.fetchTable.mockReset()
    fetch.fetchTable.mockImplementation(async (table: keyof typeof catalog) => catalog[table])
  })

  it('calculates the regimen once the patient and the regimen are set', async () => {
    renderWithProviders(<CalculatorPage />, REGIMEN_ROUTE)
    expect(await screen.findByRole('combobox', { name: 'Схема' })).toHaveValue(
      'R-CHOP-21 — ДЕМО R-CHOP-21',
    )

    await fillPatient()

    const table = screen.getByRole('table', { name: 'Дози', hidden: true })
    const rituximab = within(table).getByText('ДЕМО Ритуксимаб').closest('tr')!
    // 375 mg/m² × 2.0 m² = 750 mg; 500 + 3 × 100 mg vials; 250 mL bag keeps 1–4 mg/mL.
    // Both BSA variants are equal here, so only the one dose is shown, with no second variant.
    expect(within(rituximab).getByText('750 мг')).toBeInTheDocument()
    expect(within(rituximab).queryByText(/^за BSA 2,0/)).not.toBeInTheDocument()
    expect(within(rituximab).getByText('1 × 500 мг')).toBeInTheDocument()
    expect(within(rituximab).getByText('3 × 100 мг')).toBeInTheDocument()
    expect(within(rituximab).getByText(/NaCl 0,9% 250 мл/)).toBeInTheDocument()
    // The row itself holds no controls but the switch: everything that changes it is behind
    // «Змінити», so a course given as the protocol writes it reads as a table of numbers.
    expect(within(rituximab).queryByLabelText(/^Доза вручну/)).not.toBeInTheDocument()
    expect(within(rituximab).queryByLabelText(/^Джерело дози/)).not.toBeInTheDocument()
    expect(within(rituximab).queryByLabelText(/^Лист друку/)).not.toBeInTheDocument()
    expect(within(rituximab).getByRole('button', { name: /^Змінити/ })).toBeInTheDocument()

    // Vincristine 1.4 mg/m² × 2.0 = 2.8 mg, limited by the drug's 2 mg maximum.
    const vincristine = within(table).getByText('ДЕМО Вінкристин').closest('tr')!
    expect(within(vincristine).getByText('2 мг')).toBeInTheDocument()

    // Cyclophosphamide has no dilution parameters in the demo catalog.
    const cyclophosphamide = within(table).getByText('ДЕМО Циклофосфамід').closest('tr')!
    expect(within(cyclophosphamide).getByText('Немає параметрів розведення')).toBeInTheDocument()

    expect(screen.getByText(/BSA 2 м²/)).toBeInTheDocument()
    expect(screen.getByText(/88,9 мл\/хв/)).toBeInTheDocument()
  })

  it('says in the row of the drug that its rate was lowered to the limit in mg/h', async () => {
    const catalog = demoCatalog()
    const steps = { start_ml_h: 50, step_ml_h: 50, every_min: 30, max_ml_h: 200 }
    const params = catalog.drug_infusion_params.map((row) =>
      row.drug_id === 'rituximab'
        ? { ...row, max_rate_mg_min: 6.6667, rate_ramp: { first: steps, next: null } }
        : row,
    )
    fetch.fetchTable.mockImplementation(async (table: keyof typeof catalog) =>
      table === 'drug_infusion_params' ? params : catalog[table],
    )
    renderWithProviders(<CalculatorPage />, REGIMEN_ROUTE)
    await screen.findByRole('combobox', { name: 'Схема' })
    await fillPatient()

    // 750 mg in 250 + 75 mL: 200 mL/h would be 461.54 mg/h; 400 mg/h is 173 mL/h, set as 170.
    const table = screen.getByRole('table', { name: 'Дози', hidden: true })
    const row = within(table).getByText('ДЕМО Ритуксимаб').closest('tr')!
    expect(within(row).getByText(/461,54 мг\/год.*400 мг\/год.*170 мл\/год/)).toBeInTheDocument()
    expect(within(row).getByText('750 мг')).toBeInTheDocument()
  })

  it('empties the calculator once the reset is confirmed', async () => {
    renderWithProviders(<CalculatorPage />, REGIMEN_ROUTE)
    await screen.findByRole('combobox', { name: 'Схема' })
    await fillPatient()
    expect(window.localStorage.getItem('hp.courseDraft')).not.toBeNull()

    const press = async (name: string) =>
      act(async () => fireEvent.click(await screen.findByRole('button', { name })))
    await press('Скинути лист')
    // Nothing is touched while the question stands.
    expect(screen.getByLabelText('Вага, кг')).toHaveValue('80')
    await press('Так, скинути')

    expect(screen.getByLabelText('Вага, кг')).toHaveValue('')
    expect(screen.getByRole('combobox', { name: 'Схема' })).toHaveValue('')
    expect(screen.queryByRole('table', { name: 'Дози', hidden: true })).not.toBeInTheDocument()
    expect(window.localStorage.getItem('hp.courseDraft')).toBeNull()
  })

  it('calculates no clearance until the sex is chosen', async () => {
    renderWithProviders(<CalculatorPage />, REGIMEN_ROUTE)
    await screen.findByRole('combobox', { name: 'Схема' })
    await act(async () => {
      fireEvent.change(screen.getByLabelText('Вік, років'), { target: { value: '60' } })
      fireEvent.change(screen.getByLabelText('Зріст, см'), { target: { value: '180' } })
      fireEvent.change(screen.getByLabelText('Вага, кг'), { target: { value: '80' } })
      fireEvent.change(screen.getByLabelText('Креатинін'), { target: { value: '88,4' } })
    })
    expect(screen.getByText(/Оберіть стать/)).toBeInTheDocument()
    expect(screen.queryByText(/88,9 мл\/хв/)).not.toBeInTheDocument()
    expect(screen.getByText(/немає значення поля Стать/)).toBeInTheDocument()
  })

  it('shows the dose on the chosen BSA and the other variant under it when they differ', async () => {
    renderWithProviders(<CalculatorPage />, REGIMEN_ROUTE)
    expect(await screen.findByRole('combobox', { name: 'Схема' })).toBeInTheDocument()
    await act(async () => {
      fireEvent.change(screen.getByLabelText('Вік, років'), { target: { value: '60' } })
      fireEvent.change(screen.getByLabelText('Зріст, см'), { target: { value: '190' } })
      fireEvent.change(screen.getByLabelText('Вага, кг'), { target: { value: '110' } })
    })
    // √(190 × 110 / 3600) = 2.41 m²: 375 × 2.41 = 904 mg on the actual BSA, 750 mg on 2.0.
    const rituximab = within(screen.getByRole('table', { name: 'Дози' }))
      .getByText('ДЕМО Ритуксимаб')
      .closest('tr')!
    expect(within(rituximab).getByText('за BSA 2,0: 750 мг')).toBeInTheDocument()
  })

  it('takes a ready BSA value straight from the list', async () => {
    renderWithProviders(<CalculatorPage />, REGIMEN_ROUTE)
    expect(await screen.findByRole('combobox', { name: 'Схема' })).toBeInTheDocument()
    await fillPatient()

    const rituximab = within(screen.getByRole('table', { name: 'Дози' }))
      .getByText('ДЕМО Ритуксимаб')
      .closest('tr')!
    // 180 cm and 80 kg give a BSA of 2.0 m²: 375 mg/m² × 2.0 = 750 mg.
    expect(within(rituximab).getByText('750 мг')).toBeInTheDocument()

    await act(async () => fireEvent.click(screen.getByRole('combobox', { name: 'Дози за BSA' })))
    await act(async () => fireEvent.click(await screen.findByText('1,8 м²')))

    // The ready value replaces the calculated one: 375 × 1.8 = 675 mg.
    expect(within(rituximab).getByText('675 мг')).toBeInTheDocument()
    expect(screen.getByLabelText('BSA, м²')).toHaveValue('1,8')
  })

  /** Opens the row's own controls and gives back the panel they sit in, under the row. */
  const openSettings = async (row: HTMLElement) => {
    await act(async () => {
      fireEvent.click(within(row).getByRole('button', { name: /^Змінити/ }))
    })
    return within(row.nextElementSibling as HTMLElement)
  }

  it('reduces one drug only when it is marked and lets a drug be switched off', async () => {
    renderWithProviders(<CalculatorPage />, REGIMEN_ROUTE)
    expect(await screen.findByRole('combobox', { name: 'Схема' })).toBeInTheDocument()
    await fillPatient()

    const rituximab = within(screen.getByRole('table', { name: 'Дози' }))
      .getByText('ДЕМО Ритуксимаб')
      .closest('tr')!
    // The controls of a row are out of the way until they are asked for.
    expect(within(rituximab).queryByLabelText(/^Редукція, %/)).not.toBeInTheDocument()
    const controls = await openSettings(rituximab)
    // No percent field until the drug is marked as needing a reduction.
    expect(controls.queryByLabelText(/^Редукція, %/)).not.toBeInTheDocument()
    await act(async () => {
      fireEvent.click(controls.getByLabelText('потрібна: ДЕМО Ритуксимаб'))
    })
    await act(async () => {
      fireEvent.change(controls.getByLabelText('Редукція, %: ДЕМО Ритуксимаб'), {
        target: { value: '25' },
      })
    })
    expect(within(rituximab).getByText('563 мг')).toBeInTheDocument() // 750 − 25% = 562.5

    await act(async () => {
      fireEvent.click(within(rituximab).getByRole('switch'))
    })
    expect(screen.queryByText(/NaCl 0,9% 250 мл/)).not.toBeInTheDocument()
  })

  it('switches a dose modifier on and off and takes the lowest dose of those ticked', async () => {
    const catalog = demoCatalog()
    const source = { name: 'ДЕМО: інструкція', checkedOn: '2026-09-19' }
    catalog.regimen_items.find((row) => row.id === 'r-chop-21.cyclophosphamide')!.dose_modifiers = [
      {
        key: 'azole',
        label: { uk: 'Азол за протоколом' },
        dose_value: 500,
        cap_amount: null,
        notes: null,
        default_on: true,
        source,
      },
      {
        key: 'renal',
        label: { uk: 'Ниркова недостатність' },
        dose_value: 250,
        cap_amount: null,
        notes: null,
        default_on: false,
        source,
      },
    ]
    fetch.fetchTable.mockImplementation(async (table: keyof typeof catalog) => catalog[table])

    renderWithProviders(<CalculatorPage />, REGIMEN_ROUTE)
    await screen.findByRole('combobox', { name: 'Схема' })
    await fillPatient()

    const table = screen.getByRole('table', { name: 'Дози', hidden: true })
    const row = within(table).getByText('ДЕМО Циклофосфамід').closest('tr')!
    // A modifier keeps the item's unit, so this is 500 mg/m² × 2.0 m² against the regimen's 750.
    expect(within(row).getByText('1 000 мг')).toBeInTheDocument()

    const controls = await openSettings(row)
    const azole = controls.getByRole('checkbox', { name: /Азол за протоколом/ })
    await act(async () => fireEvent.click(azole))
    expect(within(row).getByText('1 500 мг')).toBeInTheDocument()

    // Two circumstances at once: the lower of the two doses is the one that is given.
    await act(async () => fireEvent.click(azole))
    await act(async () =>
      fireEvent.click(controls.getByRole('checkbox', { name: /Ниркова недостатність/ })),
    )
    expect(within(row).getByText('500 мг')).toBeInTheDocument()
  })

  it('shows the composition of the regimen before the patient data is entered', async () => {
    renderWithProviders(<CalculatorPage />, REGIMEN_ROUTE)
    expect(await screen.findByRole('combobox', { name: 'Схема' })).toBeInTheDocument()

    const table = within(await screen.findByRole('table', { name: 'Дози' }))
    expect(table.getByText('ДЕМО Ритуксимаб')).toBeInTheDocument()
    // The drugs can be switched off and marked for reduction without any patient data.
    expect(table.getAllByRole('switch').length).toBeGreaterThan(1)
    const controls = await openSettings(table.getByText('ДЕМО Ритуксимаб').closest('tr')!)
    expect(controls.getByLabelText('потрібна: ДЕМО Ритуксимаб')).toBeInTheDocument()
  })

  it('takes a dose typed by hand for one drug', async () => {
    renderWithProviders(<CalculatorPage />, REGIMEN_ROUTE)
    expect(await screen.findByRole('combobox', { name: 'Схема' })).toBeInTheDocument()
    await fillPatient()

    const rituximab = within(screen.getByRole('table', { name: 'Дози' }))
      .getByText('ДЕМО Ритуксимаб')
      .closest('tr')!
    const controls = await openSettings(rituximab)
    await act(async () => {
      fireEvent.change(controls.getByLabelText('Доза вручну: ДЕМО Ритуксимаб'), {
        target: { value: '700' },
      })
    })
    expect(within(rituximab).getByText('700 мг')).toBeInTheDocument()
    expect(within(rituximab).getByText('вручну')).toBeInTheDocument()
  })

  it('shows the calculation chain for a dose', async () => {
    renderWithProviders(<CalculatorPage />, REGIMEN_ROUTE)
    expect(await screen.findByRole('combobox', { name: 'Схема' })).toBeInTheDocument()
    await fillPatient()

    const rituximab = within(screen.getByRole('table', { name: 'Дози' }))
      .getByText('ДЕМО Ритуксимаб')
      .closest('tr')!
    await act(async () => {
      fireEvent.click(within(rituximab).getByRole('button', { name: 'Як порахували' }))
    })
    // The chain sits in the row below the drug: its own controls are not open.
    const details = within(rituximab.nextElementSibling as HTMLElement)
    expect(details.getByText(/BSA за Mosteller: √\(180 см × 80 кг \/ 3600\)/)).toBeInTheDocument()
    expect(details.getByText(/375 мг\/м² × 2 м²/)).toBeInTheDocument()
    expect(details.getByText(/Округлення до 1 мг/)).toBeInTheDocument()
  })

  it('narrows the regimen list by disease and by what can be obtained', async () => {
    const catalog = demoCatalog()
    catalog.drugs.find((drug) => drug.id === 'rituximab')!.availability = 'unavailable'
    fetch.fetchTable.mockImplementation(async (table: keyof typeof catalog) => catalog[table])
    renderWithProviders(<CalculatorPage />)

    const regimen = await screen.findByRole('combobox', { name: 'Схема' })
    await act(async () => fireEvent.click(regimen))
    expect(await screen.findByText('R-CHOP-21 — ДЕМО R-CHOP-21')).toBeInTheDocument()
    expect(screen.getByText('недоступний')).toBeInTheDocument()

    // The regimen is kept unless the physician asks for obtainable ones only.
    await act(async () =>
      fireEvent.click(screen.getByLabelText('Лише схеми з доступних препаратів')),
    )
    await act(async () => fireEvent.click(regimen))
    expect(screen.queryByText('R-CHOP-21 — ДЕМО R-CHOP-21')).not.toBeInTheDocument()
  })

  it('says in the dose table which drug cannot be obtained, and why', async () => {
    const catalog = demoCatalog()
    const rituximab = catalog.drugs.find((drug) => drug.id === 'rituximab')!
    rituximab.availability = 'unavailable'
    rituximab.notes = { uk: 'Не зареєстрований в Україні.', en: 'Not registered in Ukraine.' }
    // Every other demo drug is registered; one of them carries a note of its own.
    catalog.drugs.find((drug) => drug.id === 'doxorubicin')!.notes = {
      uk: 'ДЕМО примітка до препарату.',
      en: 'DEMO drug note.',
    }
    fetch.fetchTable.mockImplementation(async (table: keyof typeof catalog) => catalog[table])
    renderWithProviders(<CalculatorPage />, REGIMEN_ROUTE)
    expect(await screen.findByRole('combobox', { name: 'Схема' })).toBeInTheDocument()

    // The badge in the regimen list names no drug; the row has to, or the physician cannot tell
    // which of the four drugs in the course is the one that has to be found elsewhere.
    const table = within(await screen.findByRole('table', { name: 'Дози' }))
    const row = table.getByText('ДЕМО Ритуксимаб').closest('tr')!
    expect(within(row).getByText(/недоступний\. Не зареєстрований в Україні\./)).toBeInTheDocument()

    // Only that drug is marked: a registered drug the department does not stock is not news,
    // but its own note still is, so the note stays without the badge.
    expect(table.getAllByText(/недоступний/)).toHaveLength(1)
    expect(table.queryByText(/зареєстрований в Україні$/)).not.toBeInTheDocument()
    const doxorubicin = table.getByText('ДЕМО Доксорубіцин').closest('tr')!
    expect(within(doxorubicin).getByText('ДЕМО примітка до препарату.')).toBeInTheDocument()
  })

  it("shows the regimen's own note under the drug it is written for", async () => {
    const catalog = demoCatalog()
    catalog.regimen_items.find((row) => row.id === 'r-chop-21.cyclophosphamide')!.notes = {
      uk: 'Вводити після ритуксимабу',
      en: 'Given after rituximab',
    }
    fetch.fetchTable.mockImplementation(async (table: keyof typeof catalog) => catalog[table])
    renderWithProviders(<CalculatorPage />, REGIMEN_ROUTE)
    await screen.findByRole('combobox', { name: 'Схема' })

    const table = await screen.findByRole('table', { name: 'Дози' })
    const row = within(table).getByText('ДЕМО Циклофосфамід').closest('tr')!
    expect(within(row).getByText('Вводити після ритуксимабу')).toBeInTheDocument()
    const rituximab = within(table).getByText('ДЕМО Ритуксимаб').closest('tr')!
    expect(within(rituximab).queryByText('Примітка схеми:')).not.toBeInTheDocument()
  })

  it('makes a printable sheet out of lines written by hand, with no regimen at all', async () => {
    renderWithProviders(<CalculatorPage />)
    await screen.findByRole('combobox', { name: 'Схема' })

    // Nothing is calculated and nothing is on paper yet, so there is nothing to download.
    expect(screen.queryByRole('button', { name: 'Завантажити .xlsx' })).not.toBeInTheDocument()

    // Hand-written lines sit in a folded section of the schedule tab; the physician opens it.
    await act(async () => fireEvent.click(screen.getByRole('tab', { name: 'Графік введень' })))
    await act(async () => fireEvent.click(screen.getByRole('button', { name: /Рядки від руки/ })))
    await act(async () => fireEvent.click(screen.getByRole('button', { name: 'Додати рядок' })))
    await act(async () =>
      fireEvent.change(screen.getByLabelText('Призначення'), {
        target: { value: 'Sol. NaCl 0,9% — 400,0 в/в крапельно' },
      }),
    )

    await act(async () => fireEvent.click(screen.getByRole('tab', { name: 'Друк і шапка' })))
    expect(screen.getByRole('button', { name: 'Завантажити .xlsx' })).toBeInTheDocument()

    // And the line is on the schedule for its day, at the hour it was written for, so the sheet
    // can be read before it is printed.
    await act(async () => fireEvent.click(screen.getByRole('tab', { name: 'Графік введень' })))
    const day = screen.getByRole('table', { name: 'День 1' })
    expect(within(day).getByText('Sol. NaCl 0,9% — 400,0 в/в крапельно')).toBeInTheDocument()
  })

  it('opens a regimen with the cytostatics on and the supportive therapy off', async () => {
    const catalog = demoCatalog()
    catalog.regimen_items.find((row) => row.id === 'r-chop-21.prednisolone')!.role = 'supportive'
    fetch.fetchTable.mockImplementation(async (table: keyof typeof catalog) => catalog[table])
    renderWithProviders(<CalculatorPage />, REGIMEN_ROUTE)
    await screen.findByRole('combobox', { name: 'Схема' })
    await fillPatient()

    // What a patient actually gets of the supportive therapy is decided at the bedside.
    expect(screen.getByLabelText('Препарат у курсі: ДЕМО Преднізолон')).not.toBeChecked()
    expect(screen.getByLabelText('Препарат у курсі: ДЕМО Ритуксимаб')).toBeChecked()
    // Switched off means out of the course, not merely unticked: nothing to order for it, and
    // no line for it on the sheet.
    await act(async () =>
      fireEvent.click(screen.getByRole('tab', { name: 'Флакони / потреба', hidden: true })),
    )
    const supply = screen.getByRole('table', { name: 'Потреба на курс', hidden: true })
    expect(within(supply).queryByText(/Преднізолон/)).not.toBeInTheDocument()
    expect(within(supply).getAllByText(/Ритуксимаб/).length).toBeGreaterThan(0)
  })

  it('asks for the measurements the drugs need before calculating, naming them', async () => {
    renderWithProviders(<CalculatorPage />, REGIMEN_ROUTE)
    expect(
      await screen.findByText('Щоб розрахувати курс і друкувати листи, внесіть:'),
    ).toBeInTheDocument()
    expect(screen.getByText(/^зріст, вагу — для дози на м²/)).toBeInTheDocument()
  })

  it('calculates on a BSA entered by hand, with no height and no weight', async () => {
    renderWithProviders(<CalculatorPage />, REGIMEN_ROUTE)
    const source = await screen.findByRole('combobox', { name: 'Дози за BSA' })

    await act(async () => fireEvent.click(source))
    await act(async () => fireEvent.click(await screen.findByText('введена вручну')))
    await act(async () =>
      fireEvent.change(screen.getByLabelText('BSA, м²'), { target: { value: '1,75' } }),
    )

    // 375 mg/m² × 1.75 m² = 656.25 → 656 mg, from the typed BSA alone.
    const table = screen.getByRole('table', { name: 'Дози', hidden: true })
    const rituximab = within(table).getByText('ДЕМО Ритуксимаб').closest('tr')!
    expect(within(rituximab).getByText('656 мг')).toBeInTheDocument()
    expect(screen.getByLabelText('Зріст, см')).toHaveValue('')
    expect(screen.getByLabelText('Вага, кг')).toHaveValue('')
  })

  it('adds the standard antiviral row when its switch is turned on, and takes it away again', async () => {
    const rows = demoCatalog()
    rows.drugs.push({
      ...rows.drugs.find((drug) => drug.id === 'prednisolone')!,
      id: 'aciclovir',
      name: { uk: 'ДЕМО Ацикловір' },
    })
    fetch.fetchTable.mockImplementation(async (table: keyof typeof rows) => rows[table])
    renderWithProviders(<CalculatorPage />, REGIMEN_ROUTE)
    expect(await screen.findByRole('combobox', { name: 'Схема' })).toBeInTheDocument()
    await fillPatient()

    const table = () => screen.getByRole('table', { name: 'Дози', hidden: true })
    expect(within(table()).queryByText('ДЕМО Ацикловір')).not.toBeInTheDocument()

    const antiviral = screen
      .getByText('Противірусна профілактика')
      .closest('.mantine-Switch-root')!
      .querySelector('input')!
    await act(async () => fireEvent.click(antiviral))
    expect(within(table()).getByText('ДЕМО Ацикловір')).toBeInTheDocument()

    await act(async () => fireEvent.click(antiviral))
    expect(within(table()).queryByText('ДЕМО Ацикловір')).not.toBeInTheDocument()
  })
  it('brings the course back after the page is left, with no name kept once that is switched off', async () => {
    const first = renderWithProviders(<CalculatorPage />, REGIMEN_ROUTE)
    await screen.findByRole('combobox', { name: 'Схема' })
    await fillPatient()
    await act(async () => fireEvent.click(consentSwitch()))
    await act(async () => {
      fireEvent.change(screen.getByLabelText(/Прізвище/), { target: { value: 'Петренко І. І.' } })
      fireEvent.change(screen.getByLabelText('Цикл №'), { target: { value: '3' } })
    })

    // Switched off, nothing that names the patient is written to the device.
    const stored = () => window.localStorage.getItem('hp.courseDraft') ?? ''
    expect(stored()).not.toContain('Петренко')
    expect(stored()).toContain('r-chop-21')

    // Leaving for the disease pages unmounts the calculator; the course comes back with it.
    first.unmount()
    renderWithProviders(<CalculatorPage />, { route: '/calculator' })
    expect(await screen.findByRole('combobox', { name: 'Схема' })).toHaveValue(
      'R-CHOP-21 — ДЕМО R-CHOP-21',
    )
    expect(screen.getByLabelText('Вага, кг')).toHaveValue('80')
    expect(screen.getByLabelText('Цикл №')).toHaveValue('3')
    expect(screen.getByLabelText(/Прізвище/)).toHaveValue('')
    const table = screen.getByRole('table', { name: 'Дози', hidden: true })
    expect(within(table).getByText('ДЕМО Ритуксимаб')).toBeInTheDocument()
  })

  it('keeps the course when the menu link to the calculator is followed from the calculator', async () => {
    renderWithProviders(
      <>
        <Link to="/calculator">Калькулятор</Link>
        <CalculatorPage />
      </>,
      REGIMEN_ROUTE,
    )
    await screen.findByRole('combobox', { name: 'Схема' })
    await fillPatient()

    await act(async () => fireEvent.click(screen.getByRole('link', { name: 'Калькулятор' })))

    expect(screen.getByRole('combobox', { name: 'Схема' })).toHaveValue(
      'R-CHOP-21 — ДЕМО R-CHOP-21',
    )
    expect(window.localStorage.getItem('hp.courseDraft')).toContain('r-chop-21')
    const table = screen.getByRole('table', { name: 'Дози', hidden: true })
    expect(within(table).getByText('ДЕМО Ритуксимаб')).toBeInTheDocument()
  })

  it('gives the antibody and its premedication on day 0 when switched on, the cytostatics on day 1', async () => {
    renderWithProviders(<CalculatorPage />, REGIMEN_ROUTE)
    await screen.findByRole('combobox', { name: 'Схема' })
    await fillPatient()
    const dayZero = screen
      .getByText('Антитіла в день 0')
      .closest('.mantine-Switch-root')!
      .querySelector('input')!
    // Off by default: the protocol is printed as it is written.
    expect(dayZero).not.toBeChecked()
    await act(async () => fireEvent.click(dayZero))

    await act(async () => fireEvent.click(screen.getByRole('tab', { name: 'Графік введень' })))
    const day0 = await screen.findByRole('table', { name: 'День 0' })
    const day1 = screen.getByRole('table', { name: 'День 1' })
    expect(within(day0).getByText('ДЕМО Ритуксимаб')).toBeInTheDocument()
    expect(within(day0).queryByText('ДЕМО Доксорубіцин')).not.toBeInTheDocument()
    expect(within(day1).getByText('ДЕМО Доксорубіцин')).toBeInTheDocument()
    expect(within(day1).queryByText('ДЕМО Ритуксимаб')).not.toBeInTheDocument()
    expect(screen.getByText('Відхилення від схеми: 1')).toBeInTheDocument()
  })

  it('keeps the name by default', async () => {
    const first = renderWithProviders(<CalculatorPage />, REGIMEN_ROUTE)
    await screen.findByRole('combobox', { name: 'Схема' })
    await fillPatient()
    expect(consentSwitch()).toBeChecked()
    await act(async () =>
      fireEvent.change(screen.getByLabelText(/Прізвище/), { target: { value: 'Петренко І. І.' } }),
    )

    first.unmount()
    renderWithProviders(<CalculatorPage />, REGIMEN_ROUTE)
    expect(await screen.findByLabelText(/Прізвище/)).toHaveValue('Петренко І. І.')
  })
  it('opens a course from a card file, fields and regimen and all', async () => {
    const state = initialCourseState()
    const card = courseCard('r-chop-21', {
      ...state,
      patientForm: {
        ...state.patientForm,
        fullName: 'Петренко І. І.',
        sex: 'male',
        ageYears: 60,
        heightCm: 180,
        weightKg: 80,
      },
      courseSettings: { ...state.courseSettings, cycleNumber: 4 },
    })

    renderWithProviders(<CalculatorPage />, { route: '/calculator' })
    await screen.findByRole('combobox', { name: 'Схема' })
    const input = document.querySelector('input[type="file"]')! as HTMLInputElement
    const file = new File([JSON.stringify(card)], 'course.json', { type: 'application/json' })
    await act(async () => {
      fireEvent.change(input, { target: { files: [file] } })
    })

    expect(await screen.findByText('Курс відкрито з картки.')).toBeInTheDocument()
    expect(screen.getByLabelText(/Прізвище/)).toHaveValue('Петренко І. І.')
    expect(screen.getByLabelText('Цикл №')).toHaveValue('4')
    expect(screen.getByRole('combobox', { name: 'Схема' })).toHaveValue(
      'R-CHOP-21 — ДЕМО R-CHOP-21',
    )
    const table = screen.getByRole('table', { name: 'Дози', hidden: true })
    expect(within(table).getByText('ДЕМО Ритуксимаб')).toBeInTheDocument()
  })

  it('says so and changes nothing when the file is not a course card', async () => {
    renderWithProviders(<CalculatorPage />, REGIMEN_ROUTE)
    await screen.findByRole('combobox', { name: 'Схема' })
    await fillPatient()
    const input = document.querySelector('input[type="file"]')! as HTMLInputElement
    await act(async () => {
      fireEvent.change(input, {
        target: { files: [new File(['{"what":"this"}'], 'other.json')] },
      })
    })

    expect(
      await screen.findByText('Це не картка курсу цієї версії — курс не змінено.'),
    ).toBeInTheDocument()
    expect(screen.getByLabelText('Вага, кг')).toHaveValue('80')
  })
})

function consentSwitch(): HTMLInputElement {
  return screen
    .getByText('Зберігати ПІБ, № історії хвороби і дату народження')
    .closest('.mantine-Switch-root')!
    .querySelector('input')!
}
