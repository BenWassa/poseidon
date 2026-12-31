/**
 * An edit replaces every field the form shows, and leaves alone the one it
 * does not: a note attached to a single sighting.
 */
import { describe, expect, it } from 'vitest';

import type { Dive } from '@poseidon/domain';

import {
  diveDraftFromDive,
  diveDraftToUpdate,
  isDraftUntouched,
  emptyDiveDraft,
} from '../src/features/log-dive/model';

const dive: Dive = {
  id: 'dive-1',
  date: '2026-08-29',
  siteName: 'Palancar Gardens',
  areaName: 'Cozumel',
  countryCode: 'MX',
  regionId: 'mx-caribbean-cozumel',
  maxDepth: { value: 21, unit: 'm' },
  durationMinutes: 48,
  operator: 'A dive shop',
  buddies: ['Sam', 'Alex'],
  note: 'Calm water.',
  sightings: [
    {
      id: 'sighting-1',
      creatureId: 'green-moray',
      quantity: 'one',
      note: 'Under the ledge.',
    },
  ],
  highlightCreatureId: 'green-moray',
  createdAt: '2026-08-29T18:00:00.000Z',
  updatedAt: '2026-08-29T18:00:00.000Z',
};

describe('editing a dive', () => {
  it('names every clearable field, so an emptied one is cleared', () => {
    const update = diveDraftToUpdate({
      ...diveDraftFromDive(dive),
      operator: ' ',
      buddies: '',
      note: '',
      regionId: undefined,
      countryCode: undefined,
    });

    for (const field of [
      'operator',
      'buddies',
      'note',
      'regionId',
      'countryCode',
    ]) {
      expect(update).toHaveProperty(field, undefined);
      expect(Object.keys(update)).toContain(field);
    }
  });

  it('carries a sighting note through an unrelated edit', () => {
    const update = diveDraftToUpdate({
      ...diveDraftFromDive(dive),
      depth: '24',
    });
    expect(update.sightings).toEqual([
      { creatureId: 'green-moray', quantity: 'one', note: 'Under the ledge.' },
    ]);
  });

  it('knows a draft that holds nothing but its prefilled date', () => {
    expect(isDraftUntouched(emptyDiveDraft('m'))).toBe(true);
    expect(isDraftUntouched({ ...emptyDiveDraft('m'), note: 'Hi' })).toBe(
      false,
    );
    expect(isDraftUntouched(diveDraftFromDive(dive))).toBe(false);
  });
});
