import type { paths } from '$/@types/api.js';
import { addSettingsToUrl, resolveSettings, DEPENDS_SETTINGS } from '#lib/api/settings.js';
import { getLoadFetch } from '#lib/api/loadFetch.js';
import { PUBLIC_API_HOST } from '$app/env/public';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ fetch, url, parent, depends }) => {
	depends(DEPENDS_SETTINGS);
	const runtimeFetch = getLoadFetch(fetch);
	const { settings: serverSettings } = await parent();
	const settings = resolveSettings(serverSettings);

	const searchRequestUrl = addSettingsToUrl(
		new URL(`${PUBLIC_API_HOST}/search?term=${url.searchParams.get('term')}&pageSize=50`),
		settings,
		url.searchParams
	);

	const res = await runtimeFetch(searchRequestUrl);
	const body =
		(await res.json()) as paths['/search']['get']['responses']['200']['content']['application/json'];

	return {
		...body,
		errorMessage: ''
	};
};
