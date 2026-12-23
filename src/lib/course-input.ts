import {
  amountUnitOf,
  convertAmount,
  DOMAIN_DEFAULTS,
  type CourseDrug,
  type RenalBand,
} from '../domain'
import type { Drug, DrugInfusionParams, DrugPresentation, RegimenItem } from '../schemas/catalog'
import type {
  DoseModifier,
  DoseOption,
  RenalBandRow,
  RouteAlternative,
  Solvent,
  Source,
} from '../schemas/common'
import type { LocalizedText } from './localized'
import type { CatalogIndex } from './catalog-index'

/** A regimen item ready for both the calculation and the table that shows it. */
export interface CourseItem {
  item: RegimenItem
  drug: Drug
  infusionParams: DrugInfusionParams | null
  /** The dose as this regimen writes it plus the same dose from other protocols. */
  doseChoices: DoseChoice[]
  /** Id of the choice the calculation used. */
  doseChoiceId: string
  /** Circumstances that change this dose, as the catalog records them. */
  doseModifiers: DoseModifier[]
  /** Keys of the modifiers the calculation applied. */
  activeModifierKeys: string[]
  /** What the calculation engine needs; `infusion` is set only when a volume can be derived. */
  courseDrug: CourseDrug
  /** Infusion that cannot be calculated: no catalog parameters and no fallback in the regimen. */
  missingInfusionData: boolean
  /** The row of the first, full dose split off this item by the kidney correction. */
  firstDoseOf?: string
  /** Inpatient sheet: the hours written for the row instead of how many times a day. */
  wardHours?: number[]
  /** The protocol gives this drug as an infusion the physician may switch to boluses. */
  switchable: boolean
  /** The protocol's multi-day infusion may be given short each day or round the clock. */
  infusionSwitchable: boolean
  /** How the regimen itself gives that infusion; differs from the row after a switch. */
  protocolInfusion: InfusionLength
  /** An antimicrobial infusion with several bags the label allows: the physician picks one. */
  bagSwitchable: boolean
  /** Durations the physician may pick for an antimicrobial infusion; empty means no choice. */
  durationOptions: DurationOption[]
  /** Shortest infusion the label allows, min; a typed duration never goes below it. */
  minDurationMin: number | null
  /** The duration the row has before any choice, min. */
  protocolDurationMin: number | null
  /** Routes the physician may switch this row to at the same dose, its own route included;
   *  empty when the label allows no other. */
  routeChoices: Route[]
  /** The route the regimen itself writes; differs from `item.route` after a switch. */
  protocolRoute: Route
}

type Route = RegimenItem['route']

export type InfusionLength = 'short' | 'continuous'

/** Length of a round-the-clock infusion, min. */
const CONTINUOUS_INFUSION_MIN = 24 * 60

/**
 * A drug a protocol gives for days on end either as one short infusion a day or as a 24-hour
 * infusion: doxorubicin over four consecutive days (VAD, PAD, DT-PACE, DA-EPOCH-R), and the
 * vincristine of VAD. Hospitals differ on which they use, so the physician may switch.
 */
export function canSwitchInfusionLength(
  item: Pick<RegimenItem, 'drug_id' | 'route' | 'days' | 'regimen_id'>,
): boolean {
  if (item.route !== 'iv_infusion') return false
  if (item.drug_id === 'vincristine') return item.regimen_id === 'vad'
  if (item.drug_id !== 'doxorubicin') return false
  const days = [...item.days].sort((a, b) => a - b)
  return days.length >= 4 && days[days.length - 1]! - days[0]! + 1 === days.length
}

/**
 * Doxorubicin over 24 hours is one bag a day: 500 mL by the department's standard (the
 * physician's instruction, 2026-10-13), or another of these if the ward makes it up otherwise:
 * 100 mL is the volume of DT-PACE and VTD-PACE, and the nearest bag to VAD's 96 mL syringe.
 */
export const CONTINUOUS_DOXORUBICIN_BAGS_ML = [100, 250, 500, 1000] as const
export const CONTINUOUS_DOXORUBICIN_BAG_ML = 500

export function isContinuousDoxorubicin(
  item: Pick<RegimenItem, 'drug_id' | 'route' | 'duration_min'>,
): boolean {
  return (
    item.drug_id === 'doxorubicin' &&
    item.route === 'iv_infusion' &&
    (item.duration_min ?? 0) >= CONTINUOUS_INFUSION_MIN
  )
}

/**
 * An antimicrobial (ATC group J) whose label allows more than one bag. Wards dilute these in
 * whatever saline they have, so the physician picks the volume; for chemotherapy the protocol's
 * smallest bag that keeps the concentration stays the rule.
 */
export function canSwitchBag(
  drug: Pick<Drug, 'atc_code'> & { id?: string },
  item: Pick<RegimenItem, 'route'>,
  params: Pick<DrugInfusionParams, 'bag_volumes_ml'> | null,
): boolean {
  return (
    item.route === 'iv_infusion' &&
    choosesDilution(drug) &&
    (params?.bag_volumes_ml.length ?? 0) > 1
  )
}

/**
 * Drugs other than antimicrobials whose dilution the physician picks, with the bag the department
 * gives by default. Ibandronic acid: 500 mL over 2 hours is the department's standard; the label's
 * 100 mL over 15 minutes is for normal or mildly reduced renal function only.
 */
const DEFAULT_BAG_ML: Record<string, number> = { 'ibandronic-acid': 500 }

function choosesDilution(drug: Pick<Drug, 'atc_code'> & { id?: string }): boolean {
  return (
    (drug.atc_code ?? '').startsWith('J') || (drug.id !== undefined && drug.id in DEFAULT_BAG_ML)
  )
}

/** The rows with the bags the physician picked; a bag that does not suit the dose is ignored there. */
export function applyBagChoices(items: CourseItem[], chosen: Record<string, number>): CourseItem[] {
  return items.map((item) => {
    const bag = chosen[item.item.id]
    const infusion = item.courseDrug.infusion
    if (bag === undefined || !infusion || !item.bagSwitchable) return item
    return {
      ...item,
      courseDrug: { ...item.courseDrug, infusion: { ...infusion, preferredBagMl: bag } },
    }
  })
}

/** The sheet a row is printed on: the hourly infusion sheet, or the inpatient list (form №003-4/о). */
export type SheetChoice = 'infusion' | 'ward'

/**
 * The rows on the sheet the physician picked. The regimen says where a drug goes by default — an
 * infusion on the hourly sheet, a tablet on the inpatient list — but a single subcutaneous
 * injection or a plain intravenous push does not call for a whole sheet of its own, and a
 * physician may write it into the inpatient list with the tablets. `infusion` puts a row the
 * regimen keeps on the inpatient list back onto the hourly sheet; for a supportive row timed
 * from the cytostatic (`day_support`) it keeps it there.
 */
export function applyBlockChoices(
  items: CourseItem[],
  chosen: Record<string, SheetChoice>,
): CourseItem[] {
  return items.map((entry) => {
    const choice = chosen[entry.item.id]
    if (choice === undefined) return entry
    const block: RegimenItem['block'] =
      choice === 'ward' ? 'ward' : entry.item.block === 'ward' ? 'infusion' : entry.item.block
    if (block === entry.item.block) return entry
    return { ...entry, item: { ...entry.item, block }, courseDrug: { ...entry.courseDrug, block } }
  })
}

export interface DurationOption {
  durationMin: number
  /** A prolonged infusion (a beta-lactam over 3-4 h), not the label's usual one. */
  extended: boolean
}

/** The durations on offer for an antimicrobial infusion that is not raised in steps. */
export function durationOptionsOf(
  drug: Pick<Drug, 'atc_code'> & { id?: string },
  item: Pick<RegimenItem, 'route'>,
  params: Pick<DrugInfusionParams, 'duration_options' | 'rate_ramp'> | null,
): DurationOption[] {
  if (item.route !== 'iv_infusion' || !choosesDilution(drug)) return []
  if (!params || params.rate_ramp) return []
  return (params.duration_options ?? []).map((option) => ({
    durationMin: option.duration_min,
    extended: option.extended,
  }))
}

/** The rows with the durations the physician picked, never shorter than the label allows. */
export function applyDurationChoices(
  items: CourseItem[],
  chosen: Record<string, number>,
): CourseItem[] {
  return items.map((item) => {
    const minutes = chosen[item.item.id]
    if (minutes === undefined || item.durationOptions.length === 0) return item
    const durationMin = Math.max(minutes, item.minDurationMin ?? 1)
    return { ...item, courseDrug: { ...item.courseDrug, durationMin } }
  })
}

/** How the regimen's own row is given: 24 hours or less. */
export function protocolInfusionLength(item: Pick<RegimenItem, 'duration_min'>): InfusionLength {
  return (item.duration_min ?? 0) >= CONTINUOUS_INFUSION_MIN ? 'continuous' : 'short'
}

/** The routes this drug may be given by at the same dose as `route`, or none. */
export function routeChoicesOf(drug: Drug, route: Route): RouteAlternative | null {
  return drug.route_alternatives?.find((alternative) => alternative.routes.includes(route)) ?? null
}

/**
 * The routes on offer for a row. Where the label names routes at the same dose, those the
 * department has a pack for — no switch to a route whose vials or tablets it cannot count. A drug
 * whose label alternatives are not in the catalog still goes by the packs it comes in: tablets
 * by mouth, ampoules and vials IV (a drip only where the catalog says how to dilute it). Fewer
 * than two means no switch.
 */
export function availableRoutes(catalog: CatalogIndex, drug: Drug, protocolRoute: Route): Route[] {
  const packs = catalog.presentationsByDrug.get(drug.id) ?? []
  const labelled = routeChoicesOf(drug, protocolRoute)?.routes
  if (labelled) {
    const routes = labelled.filter(
      (route) =>
        route === protocolRoute ||
        packs.length === 0 ||
        packs.some((pack) => fitsRoute(pack.form, route)),
    )
    return routes.length > 1 ? routes : []
  }
  // Only between by mouth and IV: an intrathecal or a subcutaneous order is never reached from a pack.
  if (!PACK_SWITCH_ROUTES.has(protocolRoute)) return []
  const oral = packs.some((pack) => ORAL_FORMS.has(pack.form))
  const parenteral = packs.some((pack) => PARENTERAL_FORMS.has(pack.form))
  const drip = (catalog.infusionParamsByDrug.get(drug.id) ?? []).length > 0
  const routes = new Set<Route>([protocolRoute])
  if (oral) routes.add('oral')
  if (parenteral) routes.add('iv_bolus')
  if (parenteral && drip) routes.add('iv_infusion')
  return routes.size > 1 ? [...routes] : []
}

/** Routes a row may be moved between by its packs when the label names no alternative. */
const PACK_SWITCH_ROUTES = new Set<Route>(['oral', 'iv_bolus', 'iv_infusion'])

/**
 * The row given by another route the label allows at the same dose. The dose stays; what
 * belongs to the old route goes — an infusion's bag and duration — and an infusion reached by
 * the switch takes the dilution the drug's alternative names, unless the catalog has its own.
 */
export function applyRoute(
  item: RegimenItem,
  drug: Drug,
  route: Route | undefined,
  /** Routes the row may take by its packs, when the label names none (`availableRoutes`). */
  byPacks: Route[] = [],
): RegimenItem {
  if (route === undefined || route === item.route) return item
  const alternative = routeChoicesOf(drug, item.route)
  if (!(alternative ? alternative.routes.includes(route) : byPacks.includes(route))) return item
  const block =
    route === 'oral'
      ? 'ward'
      : item.block === 'ward'
        ? item.role === 'supportive'
          ? 'day_support'
          : 'infusion'
        : item.block
  if (route !== 'iv_infusion') {
    return {
      ...item,
      route,
      block,
      duration_min: null,
      fallback_solvent: null,
      fallback_volume_ml: null,
      infusion_params_id: null,
    }
  }
  const infusion = alternative?.infusion
  return {
    ...item,
    route,
    block,
    duration_min: item.duration_min ?? infusion?.duration_min ?? null,
    fallback_solvent: item.fallback_solvent ?? infusion?.solvent ?? null,
    fallback_volume_ml: item.fallback_volume_ml ?? infusion?.volume_ml ?? null,
  }
}

/**
 * What the dose is diluted in: the drug's infusion parameters when the catalog has them, otherwise
 * the solvent the regimen itself names. Saline only when neither says anything — never in place of
 * a solvent the source wrote down (oxaliplatin, liposomal doxorubicin and carboplatin by some
 * protocols go into glucose).
 */
export function solventOf(item: Pick<CourseItem, 'item' | 'infusionParams'>): Solvent {
  return item.infusionParams?.solvent ?? item.item.fallback_solvent ?? 'sodium_chloride_0_9'
}

/** One dose the physician can pick for an item: the regimen's own, or another protocol's. */
export interface DoseChoice {
  /** `DEFAULT_DOSE_CHOICE` for the dose written in the regimen, otherwise the dose itself. */
  id: string
  /** Name of the protocol; null for the regimen's own dose when the regimen names no source. */
  label: string | null
  /** What tells this alternative from the others when they share a document: the phase, the
   *  platelet count, the indication. Shown in the picker instead of the protocol's name. */
  note?: LocalizedText | null
  doseValue: number
  doseUnit: RegimenItem['dose_unit']
  capAmount: number | null
  /** Hours between administrations, given for every choice of a drug whose choices differ in it. */
  everyH?: number
  /** The document this dose comes from, shown next to the calculation chain. */
  source?: Source
}

export const DEFAULT_DOSE_CHOICE = 'default'

/**
 * Id of an alternative: the dose itself, not the name of its document. One label often states
 * several doses — a phase of the disease, a platelet count — and they must stay apart in the list.
 */
export function doseChoiceId(option: { dose_value: number; dose_unit: string }): string {
  return `${option.dose_value}-${option.dose_unit}`
}

/** The regimen's own dose first, then every alternative recorded for the item. */
export function doseChoices(catalog: CatalogIndex, item: RegimenItem): DoseChoice[] {
  const regimenSource = catalog.regimens.get(item.regimen_id)?.sources[0]
  const schedulesDiffer = item.dose_options.some(
    (option) => option.administrations_per_day !== undefined,
  )
  const everyH = (given: Pick<RegimenItem, 'administrations_per_day' | 'interval_min'>) =>
    schedulesDiffer
      ? {
          everyH:
            given.interval_min === null
              ? 24 / given.administrations_per_day
              : given.interval_min / 60,
        }
      : {}
  return [
    {
      id: DEFAULT_DOSE_CHOICE,
      label: regimenSource?.name ?? null,
      doseValue: item.dose_value,
      doseUnit: item.dose_unit,
      capAmount: item.cap_amount,
      ...everyH(item),
      ...(regimenSource === undefined ? {} : { source: regimenSource }),
    },
    ...item.dose_options.map((option) => ({
      id: doseChoiceId(option),
      label: option.source.name,
      note: option.notes,
      doseValue: option.dose_value,
      doseUnit: option.dose_unit,
      capAmount: option.cap_amount,
      ...everyH(withDoseSchedule(item, option)),
      source: option.source,
    })),
  ]
}

/** The item given as often, and over as long, as the picked dose says; unchanged when it is silent. */
function withDoseSchedule(item: RegimenItem, option: DoseOption | undefined): RegimenItem {
  if (option?.administrations_per_day === undefined) return item
  return {
    ...item,
    administrations_per_day: option.administrations_per_day,
    interval_min: option.interval_min ?? null,
    duration_min: option.duration_min ?? null,
  }
}

/**
 * The modifiers in force for an item: what the physician ticked, or — before they have touched
 * anything — the ones the protocol itself assumes.
 */
export function activeModifiers(item: RegimenItem, chosen?: string[]): DoseModifier[] {
  // An offline copy saved by an older version of the app has no such column at all.
  const modifiers = item.dose_modifiers ?? []
  if (chosen === undefined) return modifiers.filter((modifier) => modifier.default_on)
  return modifiers.filter((modifier) => chosen.includes(modifier.key))
}

/**
 * The dose after the modifiers in force. Each states a whole dose in the item's own unit, so the
 * safest of them simply wins: the lowest dose, and the lowest cap among those that name one.
 */
export function applyModifiers(
  dose: { value: number; capAmount: number | null },
  modifiers: DoseModifier[],
): { value: number; capAmount: number | null } {
  let value = dose.value
  let capAmount = dose.capAmount
  for (const modifier of modifiers) {
    if (modifier.dose_value < value) value = modifier.dose_value
    if (modifier.cap_amount !== null && (capAmount === null || modifier.cap_amount < capAmount)) {
      capAmount = modifier.cap_amount
    }
  }
  return { value, capAmount }
}

/** Infusion parameters of a drug: the one the item points at, else the default, else the only one. */
export function resolveInfusionParams(
  catalog: CatalogIndex,
  item: RegimenItem,
): DrugInfusionParams | null {
  const all = catalog.infusionParamsByDrug.get(item.drug_id) ?? []
  if (item.infusion_params_id !== null) {
    return all.find((params) => params.id === item.infusion_params_id) ?? null
  }
  return all.find((params) => params.is_default) ?? (all.length === 1 ? all[0]! : null)
}

/**
 * How the physician gives a drug whose schedule varies between hospitals. `protocol` keeps the
 * regimen's own row; `bolus` gives the same daily dose as `count` equal boluses `intervalMin`
 * apart, the first one together with the day's first chained drug.
 */
export type AdministrationMode =
  | { kind: 'protocol' }
  | { kind: 'bolus'; count: number; intervalMin: number }
  | { kind: 'short' }
  | { kind: 'continuous' }

export const PROTOCOL_MODE: AdministrationMode = { kind: 'protocol' }

/** Drugs whose way of giving the physician may switch in any protocol. */
const SWITCHABLE_DRUGS = new Set(['mesna'])

/**
 * What mesna protects against: its boluses are timed from the start of these, as on the
 * department's IGEV sheet (first bolus with the ifosfamide), not from the day's first drug.
 */
const MESNA_ANCHORS = new Set(['ifosfamide', 'cyclophosphamide'])

/** Drugs whose dose goes up to whole ampoules in every mode: 6.5 ampoules are given as 7. */
const WHOLE_PACK_DRUGS = new Set(['mesna'])

/** Only a protocol infusion can be switched: a row the protocol already gives as a bolus stays. */
export function canSwitchAdministration(item: Pick<RegimenItem, 'drug_id' | 'route'>): boolean {
  return SWITCHABLE_DRUGS.has(item.drug_id) && item.route === 'iv_infusion'
}

/** The mode a physician gets on first switching to boluses. */
export function defaultBolusMode(): AdministrationMode {
  return { kind: 'bolus', ...DOMAIN_DEFAULTS.mesnaBolus }
}

/**
 * The row as the physician chose to give it. The daily dose stays what the protocol states
 * (dose × administrations a day); only its split changes, so doses, alternatives and modifiers
 * are all rescaled to one bolus. An infusion's duration and bags no longer apply.
 */
export function applyAdministrationMode(item: RegimenItem, mode: AdministrationMode): RegimenItem {
  if (mode.kind === 'short' || mode.kind === 'continuous') {
    if (!canSwitchInfusionLength(item)) return item
    // A short infusion takes the drug's own duration and bag; a 24-hour one keeps the bag.
    return { ...item, duration_min: mode.kind === 'continuous' ? CONTINUOUS_INFUSION_MIN : null }
  }
  if (mode.kind === 'protocol' || !canSwitchAdministration(item)) return item
  const factor = item.administrations_per_day / mode.count
  return {
    ...item,
    route: 'iv_bolus',
    administrations_per_day: mode.count,
    interval_min: mode.intervalMin,
    anchor_offset_min: item.anchor_offset_min ?? 0,
    block: 'day_support',
    duration_min: null,
    fallback_solvent: null,
    fallback_volume_ml: null,
    infusion_params_id: null,
    gap_before_min: null,
    dose_value: item.dose_value * factor,
    cap_amount: item.cap_amount === null ? null : item.cap_amount * factor,
    dose_options: item.dose_options.map((option) => ({
      ...option,
      dose_value: option.dose_value * factor,
      cap_amount: option.cap_amount === null ? null : option.cap_amount * factor,
    })),
    dose_modifiers: (item.dose_modifiers ?? []).map((modifier) => ({
      ...modifier,
      dose_value: modifier.dose_value * factor,
      cap_amount: modifier.cap_amount === null ? null : modifier.cap_amount * factor,
    })),
  }
}

/**
 * Cytostatics the department never gives as a push: a regimen's «струминно» for these goes diluted,
 * over at least `DILUTED_PUSH_MIN`. Bortezomib is not among them — its label gives it as a 3–5 s
 * bolus — nor are the steroids and antibiotics a regimen also writes as pushes.
 */
const DILUTED_PUSHES = new Set([
  'cyclophosphamide',
  'cytarabine',
  'daunorubicin',
  'doxorubicin',
  'epirubicin',
  'fluorouracil',
  'idarubicin',
  'methotrexate',
  'mitoxantrone',
  'vinblastine',
  'vincristine',
  'vinorelbine',
])

/** The shortest a diluted cytostatic runs, min. */
export const DILUTED_PUSH_MIN = 15

/** Where the department's own design names no bag for the drug: 100 mL of saline over 15 min. */
const DILUTED_PUSH_BAG_ML = 100

/**
 * Fastest a cytostatic runs through a peripheral cannula, mL/h. A faster pace is the one the
 * department's design gives through a central venous catheter, and the row and the sheet say so.
 */
export const PERIPHERAL_MAX_RATE_ML_H = 500

/** The bag and time the department's own sheets give the drug. */
function isDepartmentDesign(params: DrugInfusionParams | null): params is DrugInfusionParams {
  return params?.sources?.some((source) => source.name.startsWith('Дизайн відділення')) ?? false
}

/**
 * The row at the department's pace. A cytostatic the regimen gives as a push goes diluted — in the
 * department's bag over its time, or in 100 mL over 15 min where its design has none. A short
 * infusion runs no faster than the department's design gives it (cyclophosphamide 500 mL over an
 * hour, not the half hour of eviQ's BEACOPP); a slower one the regimen asks for stays as written.
 * Returns the infusion parameters to calculate it with: the drug's own unless replaced.
 */
function atDepartmentPace(
  item: RegimenItem,
  params: DrugInfusionParams | null,
): { item: RegimenItem; params: DrugInfusionParams | null } {
  if (item.role !== 'main') return { item, params }
  const design = isDepartmentDesign(params) ? params : null
  if (item.route === 'iv_bolus' && DILUTED_PUSHES.has(item.drug_id)) {
    const diluted: RegimenItem = { ...item, route: 'iv_infusion', infusion_params_id: null }
    if (design) {
      return {
        item: {
          ...diluted,
          duration_min: Math.max(design.duration_min ?? 0, DILUTED_PUSH_MIN),
        },
        params: design,
      }
    }
    return {
      item: {
        ...diluted,
        duration_min: DILUTED_PUSH_MIN,
        fallback_solvent: 'sodium_chloride_0_9',
        fallback_volume_ml: DILUTED_PUSH_BAG_ML,
      },
      // The drug's concentration limits still hold; another protocol's bag and time do not.
      params: params
        ? { ...params, bag_volumes_ml: [DILUTED_PUSH_BAG_ML], duration_min: DILUTED_PUSH_MIN }
        : null,
    }
  }
  if (
    item.route === 'iv_infusion' &&
    design?.duration_min &&
    item.duration_min !== null &&
    item.duration_min < design.duration_min
  ) {
    return { item: { ...item, duration_min: design.duration_min }, params }
  }
  return { item, params }
}

/** Builds the calculation input for every item of a regimen, in administration order. */
export function buildCourseItems(
  catalog: CatalogIndex,
  regimenId: string,
  chosenDoses?: Record<string, string>,
  chosenModifiers?: Record<string, string[]>,
  administrationModes?: Record<string, AdministrationMode>,
  chosenRoutes?: Record<string, Route>,
): CourseItem[] {
  return buildCourseItemsFrom(
    catalog,
    catalog.itemsByRegimen.get(regimenId) ?? [],
    chosenDoses,
    chosenModifiers,
    administrationModes,
    chosenRoutes,
  )
}

/** Same for an arbitrary list of items, including drugs the physician added by hand. */
export function buildCourseItemsFrom(
  catalog: CatalogIndex,
  protocolItems: RegimenItem[],
  chosenDoses?: Record<string, string>,
  chosenModifiers?: Record<string, string[]>,
  administrationModes?: Record<string, AdministrationMode>,
  chosenRoutes?: Record<string, Route>,
): CourseItem[] {
  const switchable = new Set(
    protocolItems.filter((item) => canSwitchAdministration(item)).map((item) => item.id),
  )
  const protocolRoutes = new Map(protocolItems.map((item) => [item.id, item.route]))
  const protocolPerDay = new Map(
    protocolItems.map((item) => [item.id, item.administrations_per_day]),
  )
  const protocolLengths = new Map(
    protocolItems.map((item) => [item.id, protocolInfusionLength(item)]),
  )
  const items = protocolItems.map((item) => {
    const drug = catalog.drugs.get(item.drug_id)
    const routed = drug
      ? applyRoute(item, drug, chosenRoutes?.[item.id], availableRoutes(catalog, drug, item.route))
      : item
    return applyAdministrationMode(routed, administrationModes?.[item.id] ?? PROTOCOL_MODE)
  })
  const anchorItem = protocolItems.find(
    (item) => MESNA_ANCHORS.has(item.drug_id) && item.block === 'infusion',
  )
  return items.flatMap((asWritten) => {
    const drug = catalog.drugs.get(asWritten.drug_id)
    if (!drug) return []
    const choices = doseChoices(catalog, asWritten)
    const chosen =
      choices.find((choice) => choice.id === chosenDoses?.[asWritten.id]) ?? choices[0]!
    const option = asWritten.dose_options.find((dose) => doseChoiceId(dose) === chosen.id)
    const { item, params } = atDepartmentPace(
      withDoseSchedule(asWritten, option),
      resolveInfusionParams(catalog, asWritten),
    )
    const presentations = (catalog.presentationsByDrug.get(item.drug_id) ?? [])
      .filter((presentation) => fitsRoute(presentation.form, item.route))
      .map((presentation) => ({
        id: presentation.id,
        strengthAmount: presentation.strength_amount,
        unit: presentation.strength_unit,
      }))
    const infusion = buildInfusionParams(item, params)
    // The regimen's own cap is already in the dose's unit; the drug's maximum is in the unit the
    // drug is measured in, which is not always the same one.
    const capAmount =
      chosen.capAmount ??
      (drug.max_single_dose_amount === null
        ? null
        : convertAmount(
            drug.max_single_dose_amount,
            drug.amount_unit,
            amountUnitOf(chosen.doseUnit),
            drug.unit_equivalence,
          ))
    const durationMin = item.duration_min ?? params?.duration_min ?? null
    const modifiers = activeModifiers(item, chosenModifiers?.[item.id])
    const dosed = applyModifiers({ value: chosen.doseValue, capAmount }, modifiers)
    // The label's ranges are written for the regimen's own dose given as the regimen gives it;
    // for another dose they would be a guess, so they are not applied, and the row says so —
    // unless the catalog states that they hold for that dose as well.
    const renalBands = item.renal_bands ?? []
    const ownDose =
      dosed.value === chosen.doseValue &&
      (chosen.id === DEFAULT_DOSE_CHOICE
        ? item.administrations_per_day === protocolPerDay.get(item.id)
        : option?.same_renal_bands === true)

    const courseDrug: CourseDrug = {
      id: item.id,
      drugKey: item.drug_id,
      dose: {
        value: dosed.value,
        unit: chosen.doseUnit,
        ...(dosed.capAmount === null ? {} : { capAmount: dosed.capAmount }),
      },
      days: item.days,
      administrationsPerDay: item.administrations_per_day,
      ...(durationMin === null ? {} : { durationMin }),
      ...(item.gap_before_min === null ? {} : { gapBeforeMin: item.gap_before_min }),
      ...(infusion ? { infusion } : {}),
      ...(infusion?.rateRamp
        ? {
            infusionSeries: {
              key: item.drug_id,
              splitFirst: params?.ramp_sequence?.split_first ?? false,
            },
          }
        : {}),
      ...(presentations.length > 0 ? { presentations } : {}),
      ...(WHOLE_PACK_DRUGS.has(item.drug_id) && presentations.length > 0
        ? { roundUpToWholePack: true }
        : {}),
      ...(drug.review_rules ? { reviewRules: drug.review_rules } : {}),
      ...(drug.unit_equivalence ? { unitEquivalence: drug.unit_equivalence } : {}),
      ...(drug.dosing_weight && drug.dosing_weight !== 'actual'
        ? { dosingWeight: drug.dosing_weight }
        : {}),
      ...(drug.dose_rounding_step ? { roundingStep: drug.dose_rounding_step } : {}),
      ...(renalBands.length === 0
        ? {}
        : ownDose
          ? {
              renalBands: renalBands.map((band) => renalBandOf(band)),
            }
          : { renalBandsNotForDose: true }),
      block: item.block,
      isMain: item.role === 'main',
      ...(item.anchor_offset_min === null ? {} : { anchorOffsetMin: item.anchor_offset_min }),
      ...(item.interval_min === null ? {} : { intervalMin: item.interval_min }),
      ...(anchorItem && item.drug_id === 'mesna' && item.block === 'day_support'
        ? { anchorDrugId: anchorItem.id }
        : {}),
    }

    return [
      {
        item,
        drug,
        infusionParams: params,
        doseChoices: choices,
        doseChoiceId: chosen.id,
        doseModifiers: item.dose_modifiers ?? [],
        activeModifierKeys: modifiers.map((modifier) => modifier.key),
        courseDrug,
        missingInfusionData: item.route === 'iv_infusion' && !infusion,
        switchable: switchable.has(item.id),
        infusionSwitchable: canSwitchInfusionLength(item),
        protocolInfusion: protocolLengths.get(item.id) ?? protocolInfusionLength(item),
        bagSwitchable: canSwitchBag(drug, item, params) || isContinuousDoxorubicin(item),
        durationOptions: durationOptionsOf(drug, item, params),
        minDurationMin: params?.min_duration_min ?? null,
        protocolDurationMin: durationMin,
        routeChoices: availableRoutes(catalog, drug, protocolRoutes.get(item.id) ?? item.route),
        protocolRoute: protocolRoutes.get(item.id) ?? item.route,
      },
    ]
  })
}

function buildInfusionParams(
  item: RegimenItem,
  params: DrugInfusionParams | null,
): CourseDrug['infusion'] {
  if (item.route !== 'iv_infusion') return undefined
  const continuousDoxorubicin = isContinuousDoxorubicin(item)
  // Fallback volume from the regimen template is used when the catalog has no bag volumes.
  const bagVolumesMl = continuousDoxorubicin
    ? [...CONTINUOUS_DOXORUBICIN_BAGS_ML]
    : params && params.bag_volumes_ml.length > 0
      ? params.bag_volumes_ml
      : item.fallback_volume_ml === null
        ? []
        : [item.fallback_volume_ml]
  // No bag, but the drug's own concentration is known: it is given undiluted (immunoglobulin).
  const undiluted =
    bagVolumesMl.length === 0 &&
    params !== null &&
    params.stock_concentration_mg_ml !== null &&
    params.bag_volumes_ml.length === 0
  if (bagVolumesMl.length === 0 && !undiluted) return undefined

  return {
    bagVolumesMl,
    ...(continuousDoxorubicin ? { preferredBagMl: CONTINUOUS_DOXORUBICIN_BAG_ML } : {}),
    ...(DEFAULT_BAG_ML[item.drug_id] === undefined
      ? {}
      : { preferredBagMl: DEFAULT_BAG_ML[item.drug_id] }),
    ...(params?.concentration_min_mg_ml === null || params?.concentration_min_mg_ml === undefined
      ? {}
      : { concentrationMinMgMl: params.concentration_min_mg_ml }),
    ...(params?.concentration_max_mg_ml === null || params?.concentration_max_mg_ml === undefined
      ? {}
      : { concentrationMaxMgMl: params.concentration_max_mg_ml }),
    ...(params?.stock_concentration_mg_ml === null ||
    params?.stock_concentration_mg_ml === undefined
      ? {}
      : { stockConcentrationMgMl: params.stock_concentration_mg_ml }),
    ...(params?.max_rate_mg_min === null || params?.max_rate_mg_min === undefined
      ? {}
      : { maxRateMgMin: params.max_rate_mg_min }),
    ...(params?.rate_ramp
      ? {
          rateRamp: {
            first: toRateSteps(params.rate_ramp.first),
            ...(params.rate_ramp.next === null ? {} : { next: toRateSteps(params.rate_ramp.next) }),
            ...(params.ramp_sequence?.second
              ? { second: toRateSteps(params.ramp_sequence.second) }
              : {}),
            ...(params.ramp_sequence?.first_bag_ml
              ? { firstBagVolumeMl: params.ramp_sequence.first_bag_ml }
              : {}),
          },
        }
      : {}),
  }
}

/** A range of creatinine clearance as the calculation reads it. */
function renalBandOf(band: RenalBandRow): RenalBand {
  const range = { minMlMin: band.crcl_min, maxMlMin: band.crcl_max }
  if (band.withhold !== null) return { ...range, withhold: band.withhold }
  // The catalog check makes sure a range without `withhold` has its dose and frequency.
  return {
    ...range,
    doseValue: band.dose_value!,
    administrationsPerDay: band.administrations_per_day!,
    ...(band.cap_amount === undefined ? {} : { capAmount: band.cap_amount }),
    ...(band.interval_min === null ? {} : { intervalMin: band.interval_min }),
    ...(band.dose_min === null || band.dose_max === null
      ? {}
      : { doseRange: { min: band.dose_min, max: band.dose_max } }),
    ...(band.first_dose_full ? { firstDoseFull: true as const } : {}),
    ...(band.every_other_day_full ? { everyOtherDayFull: true as const } : {}),
  }
}

/** A drug the physician added to the course by hand, shaped like a regimen item. */
export function customCourseItem(params: {
  id: string
  drugId: string
  doseValue: number
  doseUnit: RegimenItem['dose_unit']
  days: number[]
  route: RegimenItem['route']
  durationMin?: number | null
  sortOrder: number
}): RegimenItem {
  return {
    id: params.id,
    regimen_id: '',
    drug_id: params.drugId,
    role: 'main',
    route: params.route,
    dose_value: params.doseValue,
    dose_unit: params.doseUnit,
    cap_amount: null,
    days: params.days,
    administrations_per_day: 1,
    infusion_params_id: null,
    duration_min: params.durationMin ?? null,
    fallback_solvent: null,
    fallback_volume_ml: null,
    gap_before_min: null,
    notes: null,
    sort_order: params.sortOrder,
    dose_options: [],
    dose_modifiers: [],
    renal_bands: [],
    // A drug added by hand is placed like the rest of its kind: tablets on the ward sheet.
    block: params.route === 'oral' ? 'ward' : 'infusion',
    interval_min: null,
    anchor_offset_min: null,
  }
}

/** The database writes the rate steps in snake_case; the calculation engine speaks camelCase. */
function toRateSteps(steps: {
  start_ml_h: number
  step_ml_h: number
  every_min: number
  max_ml_h: number
}) {
  return {
    startMlH: steps.start_ml_h,
    stepMlH: steps.step_ml_h,
    everyMin: steps.every_min,
    maxMlH: steps.max_ml_h,
  }
}

const ORAL_FORMS = new Set<DrugPresentation['form']>(['tablet', 'capsule'])
const PARENTERAL_FORMS = new Set<DrugPresentation['form']>(['vial', 'ampoule', 'syringe'])

/**
 * A tablet cannot be given intravenously and an ampoule cannot be swallowed, so the vial/tablet
 * count uses only the packs that match the route of this item.
 */
export function fitsRoute(form: DrugPresentation['form'], route: RegimenItem['route']): boolean {
  if (form === 'other') return false
  // A bottle of drops or a tube of ointment is not used up one pack per administration, so no
  // pack is counted against a topical order. The need for the course is a separate question.
  if (route === 'topical') return false
  return route === 'oral' ? ORAL_FORMS.has(form) : PARENTERAL_FORMS.has(form)
}
