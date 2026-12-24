import { Select, Stack, Text, type SelectProps } from '@mantine/core'
import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { findDrugOptions, matchedBrand, type DrugOption } from '../../lib/drug-options'

/** More than this in an open list is not read, and drawing two thousand rows is slow. */
const SHOWN = 50

/**
 * Picks a drug by its name or by a brand it is sold under: «Еліквіс» finds apixaban and says
 * which brand it was found by.
 */
export function DrugSelect({
  options,
  value,
  onChange,
  ...props
}: Omit<SelectProps, 'data' | 'value' | 'onChange' | 'filter' | 'renderOption' | 'searchable'> & {
  options: DrugOption[]
  value: string | null
  onChange: (value: string | null) => void
}) {
  const { t } = useTranslation()
  const [query, setQuery] = useState('')
  const byId = useMemo(() => new Map(options.map((option) => [option.value, option])), [options])
  // Two entries may share a name (a card and a combination): only the value tells them apart.
  const data = useMemo(
    () => options.map(({ value: id, label }) => ({ value: id, label })),
    [options],
  )

  return (
    <Select
      nothingFoundMessage={t('register.pickNothing')}
      {...props}
      searchable
      data={data}
      value={value}
      onChange={(next) => onChange(next)}
      onSearchChange={setQuery}
      limit={SHOWN}
      filter={({ search, limit }) => {
        // With a drug chosen the field holds its name; opening it again offers the whole list.
        const chosen = value === null ? undefined : byId.get(value)
        const typed = chosen?.label === search ? '' : search
        return findDrugOptions(options, typed, limit).map(({ value: id, label }) => ({
          value: id,
          label,
        }))
      }}
      renderOption={({ option }) => {
        const drug = byId.get(option.value)
        const brand = drug === undefined ? null : matchedBrand(drug.brands, query)
        const note = [
          ...(brand === null ? [] : [brand]),
          ...(drug?.register ? [t('register.fromRegister')] : []),
        ].join(' · ')
        return (
          <Stack gap={0}>
            <Text size="sm">{option.label}</Text>
            {note !== '' && (
              <Text size="xs" c="dimmed">
                {note}
              </Text>
            )}
          </Stack>
        )
      }}
    />
  )
}
