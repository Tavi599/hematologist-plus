import { useMemo, type ReactNode } from 'react'

import type { CatalogIndex } from '../../lib/catalog-index'
import { useRegister, withRegister } from '../../lib/register'

/** Hands its children the catalog with the State Register in it, once the register is read. */
export function WithRegister({
  catalog,
  children,
}: {
  catalog: CatalogIndex
  children: (catalog: CatalogIndex) => ReactNode
}) {
  const register = useRegister().data
  const merged = useMemo(() => withRegister(catalog, register), [catalog, register])
  return <>{children(merged)}</>
}
