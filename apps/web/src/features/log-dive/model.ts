import type {
  CreateDiveInput,
  DepthUnit,
  Dive,
  SightingQuantity,
  UpdateDiveInput,
} from '@poseidon/domain';
import { todayIso } from '../../lib/format';

export const LOG_DIVE_STEPS = [
  'Where and when',
  'Dive basics',
  'What did you see?',
  'Memory',
] as const;
export type LogDiveMode = 'create' | 'edit';
export interface Selection {
  creatureId: string;
  quantity?: SightingQuantity;
  /** Not editable in the form, but it must survive an edit of the dive. */
  note?: string;
}
export interface DiveDraft {
  date: string;
  areaName: string;
  regionId: string | undefined;
  countryCode: string | undefined;
  siteName: string;
  depth: string;
  depthUnit: DepthUnit;
  duration: string;
  operator: string;
  buddies: string;
  note: string;
  selections: Selection[];
  highlightCreatureId: string | undefined;
}

export function emptyDiveDraft(depthUnit: DepthUnit): DiveDraft {
  return {
    date: todayIso(),
    areaName: '',
    regionId: undefined,
    countryCode: undefined,
    siteName: '',
    depth: '',
    depthUnit,
    duration: '',
    operator: '',
    buddies: '',
    note: '',
    selections: [],
    highlightCreatureId: undefined,
  };
}

export function diveDraftFromDive(dive: Dive): DiveDraft {
  return {
    date: dive.date,
    areaName: dive.areaName,
    regionId: dive.regionId,
    countryCode: dive.countryCode,
    siteName: dive.siteName,
    depth: `${dive.maxDepth.value}`,
    depthUnit: dive.maxDepth.unit,
    duration: `${dive.durationMinutes}`,
    operator: dive.operator ?? '',
    buddies: dive.buddies?.join(', ') ?? '',
    note: dive.note ?? '',
    selections: dive.sightings.map((sighting) => ({
      creatureId: sighting.creatureId,
      ...(sighting.quantity ? { quantity: sighting.quantity } : {}),
      ...(sighting.note ? { note: sighting.note } : {}),
    })),
    highlightCreatureId: dive.highlightCreatureId,
  };
}

export function diveDraftToInput(draft: DiveDraft): CreateDiveInput {
  const buddies = draft.buddies
    .split(',')
    .map((value) => value.trim())
    .filter(Boolean);
  return {
    date: draft.date,
    siteName: draft.siteName.trim(),
    areaName: draft.areaName.trim(),
    ...(draft.countryCode ? { countryCode: draft.countryCode } : {}),
    ...(draft.regionId ? { regionId: draft.regionId } : {}),
    maxDepth: { value: Number(draft.depth), unit: draft.depthUnit },
    durationMinutes: Math.round(Number(draft.duration)),
    ...(draft.operator.trim() ? { operator: draft.operator.trim() } : {}),
    ...(buddies.length ? { buddies } : {}),
    ...(draft.note.trim() ? { note: draft.note.trim() } : {}),
    sightings: draft.selections.map((selection) => ({
      creatureId: selection.creatureId,
      ...(selection.quantity ? { quantity: selection.quantity } : {}),
      ...(selection.note ? { note: selection.note } : {}),
    })),
    ...(draft.highlightCreatureId
      ? { highlightCreatureId: draft.highlightCreatureId }
      : {}),
  };
}

/**
 * The form is the whole record of these fields, so an edit has to name every
 * one of them. Leaving a cleared field out would tell the store to keep the old
 * value, and an emptied note or operator would come back after saving.
 */
export function diveDraftToUpdate(draft: DiveDraft): UpdateDiveInput {
  const input = diveDraftToInput(draft);
  return {
    ...input,
    countryCode: input.countryCode,
    regionId: input.regionId,
    operator: input.operator,
    buddies: input.buddies,
    note: input.note,
    highlightCreatureId: input.highlightCreatureId,
  };
}

/** True while the diver has entered nothing beyond the prefilled date and unit. */
export function isDraftUntouched(draft: DiveDraft): boolean {
  return (
    draft.selections.length === 0 &&
    [
      draft.areaName,
      draft.siteName,
      draft.depth,
      draft.duration,
      draft.operator,
      draft.buddies,
      draft.note,
    ].every((value) => !value.trim())
  );
}

export function isDiveStepValid(draft: DiveDraft, step: number): boolean {
  if (step === 0)
    return Boolean(
      draft.date && draft.areaName.trim() && draft.siteName.trim(),
    );
  if (step !== 1) return true;
  const depth = Number(draft.depth);
  const duration = Number(draft.duration);
  return (
    Number.isFinite(depth) &&
    depth > 0 &&
    Number.isFinite(duration) &&
    duration > 0
  );
}
