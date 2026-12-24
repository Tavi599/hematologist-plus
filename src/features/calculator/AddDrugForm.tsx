import { Button, Group, NumberInput, Select, Text, TextInput } from '@mantine/core'
import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'

import type { CatalogIndex } from '../../lib/catalog-index'
import { customCourseItem, fitsRoute } from '../../lib/course-input'
import { allowedDoseUnits } from '../../lib/drug-units'
import { currentLanguage, type DynamicTranslate } from '../../lib/i18n'
import { drugOptions } from '../../lib/drug-options'
import { isRegisterId } from '../../lib/register'
import type { RegimenItem } from '../../schemas/catalog'
import { DrugSelect } from '../register/DrugSelect'
import { parseDays } from './parse-days'
import { CollapsibleCard } from './CollapsibleCard'

/** Routes a drug of the State Register may be added by; its packs say which of them fit. */
const REGISTER_ROUTES = [
  'oral',
  'iv_infusion',
  'iv_bolus',
  'subcutaneous',
  'intramuscular',
] as const satisfies RegimenItem['route'][]

/** Adds a drug that is not part of the regimen (supportive therapy, a substitution). */
export function AddDrugForm({
  catalog,
  onAdd,
  sortOrder,
}: {
  catalog: CatalogIndex
  onAdd: (item: RegimenItem) => void
  sortOrder: number
}) {
  const { t } = useTranslation()
  const tu = t as unknown as DynamicTranslate
  const language = currentLanguage()
  const [drugId, setDrugId] = useState<string | null>(null)
  const [doseValue, setDoseValue] = useState<number | string>('')
  const [doseUnit, setDoseUnit] = useState<RegimenItem['dose_unit']>('mg_flat')
  const [days, setDays] = useState('1')
  const [durationMin, setDurationMin] = useState<number | string>('')

  const [chosenRoute, setChosenRoute] = useState<RegimenItem['route'] | null>(null)

  const options = useMemo(() => drugOptions(catalog.drugs.values(), language), [catalog, language])
  const drug = drugId === null ? undefined : catalog.drugs.get(drugId)
  // The drug decides the units: a dose in mg for a drug measured in IU cannot be calculated.
  const unitOptions = allowedDoseUnits(drug)
  const effectiveUnit = unitOptions.includes(doseUnit) ? doseUnit : unitOptions[0]!
  const parsedDays = parseDays(days)
  const dose = Number(doseValue)
  // The register names no route: an ampoule may go into a vein, a muscle or under the skin, so
  // where the packs leave a choice the physician makes it.
  const fromRegister = drugId !== null && isRegisterId(drugId)
  const packs = drugId === null ? [] : (catalog.presentationsByDrug.get(drugId) ?? [])
  const routeOptions = fromRegister
    ? REGISTER_ROUTES.filter((route) => packs.some((pack) => fitsRoute(pack.form, route)))
    : []
  const registerRoute = routeOptions.length === 1 ? routeOptions[0]! : chosenRoute
  const canAdd =
    drugId !== null && parsedDays !== null && dose > 0 && (!fromRegister || registerRoute !== null)

  const submit = () => {
    if (!canAdd) return
    // Infusion when the drug has dilution parameters, otherwise an oral/bolus line.
    const hasInfusion = (catalog.infusionParamsByDrug.get(drugId) ?? []).length > 0
    onAdd(
      customCourseItem({
        id: `custom.${drugId}.${sortOrder}`,
        drugId,
        doseValue: dose,
        doseUnit: effectiveUnit,
        days: parsedDays,
        route: (fromRegister ? registerRoute : null) ?? (hasInfusion ? 'iv_infusion' : 'oral'),
        durationMin: Number(durationMin) || null,
        sortOrder,
      }),
    )
    setDrugId(null)
    setChosenRoute(null)
    setDoseValue('')
    setDays('1')
    setDurationMin('')
  }

  return (
    <CollapsibleCard title={t('calculator.doses.addTitle')}>
      <Group align="flex-end" wrap="wrap" gap="sm">
        <DrugSelect
          label={t('calculator.doses.addDrug')}
          placeholder={t('register.pickPlaceholder')}
          options={options}
          value={drugId}
          onChange={(next) => {
            setDrugId(next)
            // Levothyroxine comes in micrograms: with milligrams left standing from the drug
            // before, a typed «50» would be a thousandfold dose.
            const unit = next === null ? undefined : catalog.drugs.get(next)?.amount_unit
            if (next !== null && isRegisterId(next) && unit) setDoseUnit(`${unit}_flat`)
            setChosenRoute(null)
          }}
          style={{ minWidth: 260 }}
        />
        {fromRegister && (
          <Select
            label={t('calculator.doses.route')}
            placeholder={t('register.routePlaceholder')}
            allowDeselect={false}
            value={registerRoute}
            onChange={(route) => setChosenRoute(route as RegimenItem['route'] | null)}
            data={routeOptions.map((route) => ({ value: route, label: tu(`route.${route}`) }))}
            w={170}
          />
        )}
        <NumberInput
          label={t('calculator.doses.addDose')}
          min={0}
          value={doseValue}
          onChange={setDoseValue}
          w={120}
        />
        <Select
          label={t('calculator.doses.addUnit')}
          allowDeselect={false}
          value={effectiveUnit}
          onChange={(unit) => setDoseUnit((unit as RegimenItem['dose_unit'] | null) ?? 'mg_flat')}
          data={unitOptions.map((unit) => ({ value: unit, label: tu(`units.${unit}`) }))}
          w={140}
        />
        <TextInput
          label={t('calculator.doses.addDays')}
          placeholder={t('calculator.doses.addDaysPlaceholder')}
          value={days}
          onChange={(event) => setDays(event.currentTarget.value)}
          error={parsedDays === null ? t('calculator.doses.addInvalidDays') : null}
          w={140}
        />
        <NumberInput
          label={t('calculator.doses.addDuration')}
          min={0}
          value={durationMin}
          onChange={setDurationMin}
          w={140}
        />
        <Button onClick={submit} disabled={!canAdd}>
          {t('calculator.doses.addSubmit')}
        </Button>
      </Group>
      {fromRegister && (
        <Text size="xs" c="dimmed" mt="xs">
          {t('register.calculatorNote')}
        </Text>
      )}
    </CollapsibleCard>
  )
}
