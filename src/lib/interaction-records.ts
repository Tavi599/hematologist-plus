import { useQuery } from '@tanstack/react-query'

import { drugInteractionRowSchema, type DrugInteractionRow } from '../schemas/catalog'
import type { SessionUser } from './auth'
import { createSupabaseTableFetcher } from './catalog'
import { supabase } from './supabase'

/** Never persisted to IndexedDB: the records belong to the session that may read them. */
const INTERACTIONS_QUERY_ROOT = 'interaction-checker'

/**
 * Whether the signed-in user is on the list of those who may open the interaction checker. The
 * answer comes from the database, which also guards the records themselves; hiding the page only
 * spares everyone else a section they cannot use.
 */
export function useInteractionAccess(user: SessionUser | null) {
  return useQuery({
    queryKey: [INTERACTIONS_QUERY_ROOT, 'access', user?.id ?? null],
    enabled: user !== null && supabase !== null,
    gcTime: 0,
    queryFn: async (): Promise<boolean> => {
      const { data, error } = await supabase!.from('interaction_readers').select('user_id').limit(1)
      // The code is deployed before the migration: until the table exists nobody is on the list.
      if (error?.code === 'PGRST205') return false
      if (error) throw new Error(error.message)
      return data.length > 0
    },
  })
}

/** Every record at once: one that fails validation fails the load, never goes missing quietly. */
export function useInteractionRecords(user: SessionUser | null) {
  return useQuery({
    queryKey: [INTERACTIONS_QUERY_ROOT, 'records', user?.id ?? null],
    enabled: user !== null && supabase !== null,
    gcTime: 0,
    queryFn: async (): Promise<DrugInteractionRow[]> => {
      const rows = await createSupabaseTableFetcher(supabase!)('drug_interactions')
      return rows.map((row) => drugInteractionRowSchema.parse(row))
    },
  })
}
