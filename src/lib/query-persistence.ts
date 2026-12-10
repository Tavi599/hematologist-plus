import { createAsyncStoragePersister } from '@tanstack/query-async-storage-persister'
import type { Query } from '@tanstack/react-query'
import type { PersistQueryClientOptions } from '@tanstack/react-query-persist-client'
import { createStore, del, get, set } from 'idb-keyval'

import { CATALOG_SCHEMA_VERSION, CATALOG_TABLES, catalogRowSchemas } from '../schemas/catalog'
import { CATALOG_QUERY_ROOT } from './use-catalog'

/** Offline copy of the catalog survives this long without a successful refresh. */
export const PERSIST_MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000

/** Drops the offline copy so the next start refetches everything. */
export async function clearPersistedCatalog(): Promise<void> {
  if (!isIndexedDbAvailable()) return
  await withStorageTimeout(del(PERSIST_KEY, createStore(DB_NAME, STORE_NAME)), undefined)
}

/**
 * A store that never answers must not hold the app hostage. IndexedDB can hang instead of
 * failing — a delete left pending by a closed tab, a browser refusing storage — and the catalog
 * query stays paused until the copy is restored. After this long the app carries on as if there
 * were no offline copy, which still leaves it working online.
 */
export const STORAGE_TIMEOUT_MS = 5000

export function withStorageTimeout<T>(operation: Promise<T>, fallback: T): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined
  return Promise.race([
    operation.catch(() => fallback),
    new Promise<T>((resolve) => {
      timer = setTimeout(() => resolve(fallback), STORAGE_TIMEOUT_MS)
    }),
  ]).finally(() => clearTimeout(timer))
}

const DB_NAME = 'hematologist-plus'
const STORE_NAME = 'query-cache'
const PERSIST_KEY = 'hp.query-cache'

export function isIndexedDbAvailable(): boolean {
  return typeof indexedDB !== 'undefined'
}

/**
 * Persists successful catalog queries to IndexedDB.
 * Everything else (in particular anything derived from patient input) is excluded.
 */
export function createPersistOptions(): Omit<PersistQueryClientOptions, 'queryClient'> {
  const store = createStore(DB_NAME, STORE_NAME)
  return {
    persister: createAsyncStoragePersister({
      storage: {
        getItem: (key) =>
          withStorageTimeout<string | null>(
            get<string>(key, store).then((value) => value ?? null),
            null,
          ),
        setItem: (key, value) => withStorageTimeout(set(key, value, store), undefined),
        removeItem: (key) => withStorageTimeout(del(key, store), undefined),
      },
      key: PERSIST_KEY,
    }),
    maxAge: PERSIST_MAX_AGE_MS,
    buster: CATALOG_SCHEMA_VERSION,
    dehydrateOptions: { shouldDehydrateQuery: shouldPersistQuery },
    hydrateOptions: { defaultOptions: { deserializeData: keepOnlyReadableCatalog } },
  }
}

/** Set when the offline copy came from an older version and had columns filled in. */
let completedOldCopy = false

/** Whether the restored copy lacks columns and should be refreshed at once, not in an hour. */
export function wasOldCopyCompleted(): boolean {
  return completedOldCopy
}

/**
 * The stored copy was written by whatever version of the app was installed then. A column added
 * since would be missing from every row, and the running code would break on data it trusts.
 * Where the schema has a default for such a column the copy is completed with it, so an offline
 * device keeps its catalog; a copy this version cannot read is dropped and refetched instead.
 */
export function keepOnlyReadableCatalog(data: unknown): unknown {
  if (data === null || typeof data !== 'object') return undefined
  const rows = data as Record<string, unknown>
  const completed: Record<string, unknown[]> = {}
  for (const table of CATALOG_TABLES) {
    const value = rows[table]
    if (!Array.isArray(value)) return undefined
    // One row is enough to tell the shape apart; validating thousands on every start is not.
    if (value.length === 0) continue
    const first = catalogRowSchemas[table].safeParse(value[0])
    if (!first.success) return undefined
    const stored = value[0] as object
    if (Object.keys(first.data).every((column) => column in stored)) continue
    const parsed = value.map((row) => catalogRowSchemas[table].safeParse(row))
    if (!parsed.every((row) => row.success)) return undefined
    completed[table] = parsed.map((row) => row.data)
  }
  if (Object.keys(completed).length === 0) return data
  completedOldCopy = true
  return { ...rows, ...completed }
}

/**
 * Persist catalog queries that hold data. A failed refresh (offline) turns the status into
 * 'error' but keeps the previous data; that copy must stay persisted, or the next offline
 * start would have nothing to show.
 */
export function shouldPersistQuery(query: Pick<Query, 'queryKey' | 'state'>): boolean {
  return query.queryKey[0] === CATALOG_QUERY_ROOT && query.state.data !== undefined
}
