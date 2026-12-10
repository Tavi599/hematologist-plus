import { MantineProvider } from '@mantine/core'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client'
import { useMemo, useState, type ReactNode } from 'react'

import { usePalette } from '../lib/appearance'
import {
  createPersistOptions,
  isIndexedDbAvailable,
  wasOldCopyCompleted,
} from '../lib/query-persistence'
import { CATALOG_QUERY_ROOT } from '../lib/use-catalog'
import { AppErrorBoundary } from './AppErrorBoundary'
import { PALETTE_PRIMARY, theme } from './theme'

/**
 * The error boundary sits inside: its message is drawn with Mantine, and outside the provider it
 * would crash in turn and leave the blank page it is there to prevent.
 */
export function AppProviders({ children }: { children: ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          // Reference data changes rarely (only via admin sync), so keep it fresh for long.
          queries: { staleTime: 60 * 60 * 1000, retry: 1 },
        },
      }),
  )
  // The catalog is persisted to IndexedDB for offline use; environments without it (tests) skip that.
  const [persistOptions] = useState(() => (isIndexedDbAvailable() ? createPersistOptions() : null))

  // The palette chosen in the header gives the accent; the rest of its colours are in palettes.css.
  const [palette] = usePalette()
  const themed = useMemo(() => ({ ...theme, primaryColor: PALETTE_PRIMARY[palette] }), [palette])

  return (
    <MantineProvider theme={themed} defaultColorScheme="auto">
      {persistOptions ? (
        <PersistQueryClientProvider
          client={queryClient}
          persistOptions={persistOptions}
          onSuccess={() => {
            if (wasOldCopyCompleted()) {
              void queryClient.invalidateQueries({ queryKey: [CATALOG_QUERY_ROOT] })
            }
          }}
        >
          <AppErrorBoundary>{children}</AppErrorBoundary>
        </PersistQueryClientProvider>
      ) : (
        <QueryClientProvider client={queryClient}>
          <AppErrorBoundary>{children}</AppErrorBoundary>
        </QueryClientProvider>
      )}
    </MantineProvider>
  )
}
