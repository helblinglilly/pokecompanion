import { getAttributions } from '#lib/api/attributions.js';
import type { APIMeta } from '$/@types/api.pokecompanion';
import { PUBLIC_API_HOST } from '$app/env/public';
import type { LayoutLoad } from './$types';
import { animateSprites, meta, selectedGame } from '#lib/stores/domain.js';
import { get } from 'svelte/store';
import { getAllTagsForUser } from '$/features/tags/api';
import { DEPEND_ALL_TAGS } from '$/features/tags/depends';
import { resolveSettings } from '#lib/api/settings.js';
import { getLoadFetch } from '#lib/api/loadFetch.js';
import { browser } from '$app/env';
import { getCookie } from '#lib/utils/cookies.js';

export const load: LayoutLoad = async ({ fetch, depends, data }) => {
	depends(DEPEND_ALL_TAGS);
	const runtimeFetch = getLoadFetch(fetch);
	const attributions = getAttributions(runtimeFetch);

	// Resolve settings: on the server this uses cookie values from +layout.server.ts,
	// on the client this uses the live store values (initialised by cookieHandlers).
	const settings = resolveSettings(data.settings);

	async function getMeta() {
		const res = await runtimeFetch(`${PUBLIC_API_HOST}/meta`);

		return (await res.json()) as APIMeta;
	}

	try {
		const metaBody = await getMeta();
		// Update the meta store with the fetched data
		meta.set({
			games: metaBody.games,
			languages: metaBody.languages,
			lastPokedexEntry: metaBody.lastPokedexEntry,
			preferences: {
				animateSprites: get(animateSprites)
			}
		});

		if (get(selectedGame) === undefined) {
			selectedGame.set(metaBody.games[metaBody.games.length - 1]);
		}

		const isAuthenticated = browser ? !!getCookie('pb_auth') : !!data.currentUser;
		const tagBody = isAuthenticated
			? await getAllTagsForUser(undefined, runtimeFetch)
			: {
					currentPage: 0,
					tags: [],
					totalPages: 0
				};

		return {
			attributions: await attributions,
			...metaBody,
			tags: tagBody,
			currentUser: data.currentUser,
			settings
		};
	} catch (err) {
		console.error('Failed to get base system configuration', err);
		return {
			attributions: await attributions,
			games: [],
			languages: [],
			lastPokedexEntry: 1,
			currentUser: data.currentUser,
			tags: {
				currentPage: 0,
				tags: [],
				totalPages: 0
			},
			settings
		};
	}
};
