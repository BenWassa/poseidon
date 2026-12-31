/**
 * The representative acceptance scenario from docs/PRD.md section 14, driven
 * through the real application against real persistence.
 */
import { screen, waitFor, within } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';

import { creatures } from '../src/data/content';
import { todayIso } from '../src/lib/format';
import { renderPoseidon } from './harness';

function storedDives(): Record<string, unknown>[] {
  const raw = window.localStorage.getItem('poseidon.personal') ?? '{}';
  return (JSON.parse(raw) as { dives?: Record<string, unknown>[] }).dives ?? [];
}

async function logCozumelDive(user: ReturnType<typeof renderPoseidon>['user']) {
  // Step 1 — where and when.
  await user.click(await screen.findByRole('button', { name: 'Cozumel' }));
  await user.type(screen.getByLabelText('Dive site'), 'Palancar Gardens');
  await user.click(screen.getByRole('button', { name: /Continue/ }));

  // Step 2 — dive basics.
  await user.type(await screen.findByLabelText('Max depth'), '21');
  await user.type(screen.getByLabelText('Duration'), '48');
  await user.click(screen.getByRole('button', { name: /Choose creatures/ }));

  // Step 3 — the visual gallery, with real local content.
  expect(await screen.findByText('Likely here')).toBeInTheDocument();
  await user.click(
    await screen.findByRole('button', { name: /Green sea turtle/ }),
  );
  await user.click(screen.getByRole('button', { name: /Spotted eagle ray/ }));

  // An unlisted creature must always be possible.
  await user.type(screen.getByLabelText('Search creatures'), 'Goliath grouper');
  await user.click(
    await screen.findByRole('button', { name: /Add “Goliath grouper”/ }),
  );

  await user.click(screen.getByRole('button', { name: /Continue/ }));

  // Step 4 — highlight and memory.
  await user.click(
    await screen.findByRole('button', {
      name: 'Make Spotted eagle ray the highlight of this dive',
    }),
  );
  await user.type(
    screen.getByLabelText('Note'),
    'An eagle ray came out of the blue.',
  );
  await user.click(screen.getByRole('button', { name: /Save this memory/ }));
}

describe('the representative dive-logging scenario', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('logs a dive and reflects it across the whole product, offline and across restarts', async () => {
    const { user, reload } = renderPoseidon('/log');

    await logCozumelDive(user);

    // Saving lands on the new dive, rendered as a memory.
    expect(
      await screen.findByRole('heading', { name: 'Palancar Gardens' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent(
      'Dive saved on this device',
    );
    expect(screen.getAllByText('Cozumel').length).toBeGreaterThan(0);
    expect(screen.getAllByText('21 m').length).toBeGreaterThan(0);
    expect(screen.getAllByText('48 min').length).toBeGreaterThan(0);
    expect(
      screen.getByText('An eagle ray came out of the blue.'),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Creatures met' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Goliath grouper')).toBeInTheDocument();

    // Home reflects the dive and the derived lifetime shape immediately.
    await user.click(screen.getByRole('link', { name: /Home/ }));
    expect(
      await screen.findByText(
        'A permanent record of 1 dives exploring 1 places, with 3 creatures met along the way.',
      ),
    ).toBeInTheDocument();
    expect(screen.getByText('Latest dive')).toBeInTheDocument();

    // Journal defaults to chronological groups and keeps every encounter
    // visible as a token, including the highlighted creature.
    await user.click(screen.getByRole('link', { name: /Journal/ }));
    expect(
      await screen.findByRole('heading', { name: 'Palancar Gardens' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Date' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(
      screen.getByLabelText('Creatures met on this dive').children,
    ).toHaveLength(3);
    expect(screen.getByText('First dive in this journal')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Location' }));
    expect(
      screen.getByRole('heading', { name: 'Cozumel' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Location' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );

    // Collection is the full regional guide. Curated progress counts only the
    // two curated sightings; the user-created creature remains visible beside it.
    await user.click(screen.getByRole('link', { name: /Collection/ }));
    expect(
      await screen.findByRole('heading', {
        name: `2 of ${creatures.length} seen`,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText('Green sea turtle')).toBeInTheDocument();
    expect(screen.getByText('Goliath grouper')).toBeInTheDocument();
    expect(
      within(
        screen.getByRole('link', { name: /Green sea turtle/ }),
      ).queryByText('Not yet seen'),
    ).not.toBeInTheDocument();

    // Creature detail is grounded in personal encounter history, with sourced
    // catalogue context following rather than displacing that personal record.
    await user.click(screen.getByRole('link', { name: /Spotted eagle ray/ }));
    expect(
      await screen.findByRole('heading', { name: 'Spotted eagle ray' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Aetobatus narinari')).toBeInTheDocument();
    expect(screen.getByText('1 dive')).toBeInTheDocument();
    // The site appears both as a place chip and in the related-dive list.
    expect(screen.getAllByText('Palancar Gardens').length).toBeGreaterThan(1);
    expect(
      screen.getByRole('heading', { name: 'Curated context' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Regional relevance')).toBeInTheDocument();
    expect(
      screen.getAllByText(/REEF Geographic Zone Report/).length,
    ).toBeGreaterThan(0);

    // A creature typed by the diver still gets a complete personal history,
    // but never receives invented catalogue/source metadata.
    await user.click(
      screen.getByRole('button', { name: 'Back to collection' }),
    );
    await user.click(
      await screen.findByRole('link', { name: /Goliath grouper/ }),
    );
    expect(
      await screen.findByRole('heading', { name: 'Goliath grouper' }),
    ).toBeInTheDocument();
    expect(screen.getByText('1 dive')).toBeInTheDocument();
    expect(
      screen.queryByRole('heading', { name: 'Curated context' }),
    ).not.toBeInTheDocument();

    // A cold start rebuilds everything from persisted data.
    reload('/journal');
    expect(
      await screen.findByRole('heading', { name: 'Palancar Gardens' }),
    ).toBeInTheDocument();
  }, 10_000);

  it('edits a dive without corrupting the derived collection or history', async () => {
    const { user, reload } = renderPoseidon('/log');
    await logCozumelDive(user);
    await screen.findByRole('heading', { name: 'Palancar Gardens' });

    await user.click(screen.getByRole('link', { name: 'Edit this dive' }));

    // Correct the site and the depth.
    const site = await screen.findByLabelText('Dive site');
    await user.clear(site);
    await user.type(site, 'Palancar Caves');
    await user.click(screen.getByRole('button', { name: /Continue/ }));

    const depth = await screen.findByLabelText('Max depth');
    await user.clear(depth);
    await user.type(depth, '24');
    await user.click(screen.getByRole('button', { name: /Choose creatures/ }));

    // Drop one creature; the highlight must survive because it is still sighted.
    await user.click(
      await screen.findByRole('button', { name: /Green sea turtle/ }),
    );
    await user.click(screen.getByRole('button', { name: /Continue/ }));
    await user.click(screen.getByRole('button', { name: /Save changes/ }));

    expect(
      await screen.findByRole('heading', { name: 'Palancar Caves' }),
    ).toBeInTheDocument();
    expect(screen.getAllByText('24 m').length).toBeGreaterThan(0);

    // The dropped curated creature remains browseable but returns to unseen.
    await user.click(screen.getByRole('link', { name: /Collection/ }));
    expect(
      await screen.findByRole('heading', {
        name: `1 of ${creatures.length} seen`,
      }),
    ).toBeInTheDocument();
    expect(
      within(screen.getByRole('link', { name: /Green sea turtle/ })).getByText(
        'Not yet seen',
      ),
    ).toBeInTheDocument();

    reload('/collection');
    expect(
      await screen.findByRole('heading', {
        name: `1 of ${creatures.length} seen`,
      }),
    ).toBeInTheDocument();
  });

  it('saves an emptied note and a changed area exactly as the edit form shows them', async () => {
    const { user } = renderPoseidon('/log');
    await logCozumelDive(user);
    await screen.findByRole('heading', { name: 'Palancar Gardens' });
    expect(storedDives()[0]).toMatchObject({
      areaName: 'Cozumel',
      countryCode: 'MX',
      regionId: 'mx-caribbean-cozumel',
    });

    await user.click(screen.getByRole('link', { name: 'Edit this dive' }));
    const area = await screen.findByLabelText('Area');
    await user.clear(area);
    await user.type(area, 'Bonaire');
    await user.click(screen.getByRole('button', { name: /Continue/ }));
    await user.click(
      await screen.findByRole('button', { name: /Choose creatures/ }),
    );
    await user.click(await screen.findByRole('button', { name: /Continue/ }));
    await user.clear(await screen.findByLabelText('Note'));
    await user.click(screen.getByRole('button', { name: /Save changes/ }));

    await screen.findByRole('link', { name: 'Edit this dive' });
    expect(
      screen.queryByText('An eagle ray came out of the blue.'),
    ).not.toBeInTheDocument();
    const [saved] = storedDives();
    expect(saved).toMatchObject({ areaName: 'Bonaire' });
    expect(saved).not.toHaveProperty('note');
    // Keeping Mexico here would file a Bonaire dive under the Cozumel trip.
    expect(saved).not.toHaveProperty('regionId');
    expect(saved).not.toHaveProperty('countryCode');
  });

  it('starts an untouched draft on today rather than the day it was opened', async () => {
    const untouched = {
      date: '2026-01-02',
      areaName: '',
      siteName: '',
      depth: '',
      depthUnit: 'm',
      duration: '',
      operator: '',
      buddies: '',
      note: '',
      selections: [],
    };
    const store = (draft: object, savedOn: string) =>
      window.localStorage.setItem(
        'poseidon.log-dive.draft.v1',
        JSON.stringify({ draft, step: 0, savedOn }),
      );

    store(untouched, '2026-01-02');
    const { reload } = renderPoseidon('/log');
    expect(await screen.findByLabelText('Date')).toHaveValue(todayIso());

    // A date the diver picked, or a draft with anything in it, is kept.
    store(untouched, '2026-01-05');
    reload('/log');
    expect(await screen.findByLabelText('Date')).toHaveValue('2026-01-02');

    store({ ...untouched, siteName: 'Paso del Cedral' }, '2026-01-02');
    reload('/log');
    expect(await screen.findByLabelText('Date')).toHaveValue('2026-01-02');
  });

  it('deletes a dive only behind a safeguard, and leaves history consistent', async () => {
    const { user, reload } = renderPoseidon('/log');
    await logCozumelDive(user);
    await screen.findByRole('heading', { name: 'Palancar Gardens' });

    // The destructive action is never one tap.
    await user.click(screen.getByRole('button', { name: 'Delete dive' }));
    expect(await screen.findByText('Delete this dive?')).toBeInTheDocument();

    // Backing out changes nothing.
    await user.click(screen.getByRole('button', { name: 'Keep it' }));
    expect(screen.queryByText('Delete this dive?')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Delete dive' }));
    await user.click(await screen.findByRole('button', { name: /^Delete$/ }));

    expect(
      await screen.findByRole('heading', { name: 'No dives yet' }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: /Collection/ }));
    expect(
      await screen.findByRole('heading', {
        name: `0 of ${creatures.length} seen`,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText('Green sea turtle')).toBeInTheDocument();
    expect(screen.queryByText('Goliath grouper')).not.toBeInTheDocument();

    reload('/');
    expect(
      await screen.findByRole('heading', { name: 'Your atlas starts here' }),
    ).toBeInTheDocument();
  });

  it('reuses same-day trip context for a second dive', async () => {
    const { user } = renderPoseidon('/log');
    await logCozumelDive(user);
    await screen.findByRole('heading', { name: 'Palancar Gardens' });

    await user.click(screen.getByRole('button', { name: 'Log a dive' }));

    const reuse = await screen.findByRole('button', { name: 'Same trip' });
    expect(
      screen.getByText(/You already logged Palancar Gardens/),
    ).toBeInTheDocument();
    await user.click(reuse);

    await waitFor(() =>
      expect(screen.getByLabelText('Area')).toHaveValue('Cozumel'),
    );
  });

  it('keeps an unfinished create draft on this device and restores its step', async () => {
    const { user } = renderPoseidon('/log');

    await user.type(await screen.findByLabelText('Area'), 'Cozumel');
    await user.type(screen.getByLabelText('Dive site'), 'Paso del Cedral');
    await user.click(screen.getByRole('button', { name: /Continue/ }));
    expect(await screen.findByLabelText('Max depth')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Close, keep draft' }));
    await user.click(screen.getByRole('button', { name: 'Log a dive' }));

    expect(await screen.findByLabelText('Max depth')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Back' }));
    expect(await screen.findByLabelText('Area')).toHaveValue('Cozumel');
    expect(screen.getByLabelText('Dive site')).toHaveValue('Paso del Cedral');
  });

  it('surfaces places in the atlas without inventing coordinates', async () => {
    const { user } = renderPoseidon('/log');
    await logCozumelDive(user);
    await screen.findByRole('heading', { name: 'Palancar Gardens' });

    await user.click(screen.getByRole('link', { name: /Atlas/ }));
    expect(await screen.findByText('1 place')).toBeInTheDocument();
    expect(
      screen.getByText(/does not plot dive sites it cannot source/),
    ).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: /Cozumel/ }));
    const heading = await screen.findByRole('heading', { name: 'Cozumel' });
    expect(heading).toBeInTheDocument();
    expect(
      within(document.body).getByRole('heading', { name: 'Sites' }),
    ).toBeInTheDocument();
  });
});
