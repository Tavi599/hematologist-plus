import { Stack, Text, Title } from '@mantine/core'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { CatalogGate } from '../../features/catalog/CatalogGate'
import { WithRegister } from '../../features/register/WithRegister'
import { NeedExport } from '../../features/need/NeedExport'
import { NeedHint } from '../../features/need/NeedHint'
import { newNeedLine, type NeedLine } from '../../features/need/need-lines'
import { NeedLines } from '../../features/need/NeedLines'
import type { CatalogIndex } from '../../lib/catalog-index'
import classes from './NeedPage.module.css'

/**
 * The need for a drug on the Ministry's distribution form. The form is filled in drug by drug;
 * what one course takes is counted below it as a hint and goes nowhere near the file.
 */
export function NeedPage() {
  const { t } = useTranslation()

  return (
    <Stack>
      <Title order={1}>{t('need.title')}</Title>
      <Text c="dimmed">{t('need.lead')}</Text>
      <CatalogGate>
        {(catalog) => (
          <WithRegister catalog={catalog}>{(merged) => <NeedForm catalog={merged} />}</WithRegister>
        )}
      </CatalogGate>
    </Stack>
  )
}

function NeedForm({ catalog }: { catalog: CatalogIndex }) {
  const [lines, setLines] = useState<NeedLine[]>(() => [newNeedLine('line-1')])
  const [bsaM2, setBsaM2] = useState<number | null>(null)

  return (
    <div className={classes.layout}>
      <div className={classes.results}>
        <NeedLines catalog={catalog} lines={lines} onChange={setLines} />
      </div>
      <Stack gap="sm" className={classes.aside}>
        <NeedHint
          catalog={catalog}
          lines={lines}
          bsaM2={bsaM2}
          onBsaChange={setBsaM2}
          onChange={setLines}
        />
        <NeedExport catalog={catalog} lines={lines} />
      </Stack>
    </div>
  )
}
