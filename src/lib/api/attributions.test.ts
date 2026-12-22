import { expect, test, vi } from 'vitest';
import { getAttributions } from './attributions';

vi.mock('$app/env/public', () => ({ PUBLIC_API_HOST: 'https://api.example.com' }));

test('loads new legal sections without a client-side list of sources', async () => {
	const body = {
		providers: [],
		disclaimers: ['Notice'],
		sections: [{ title: 'New source', entries: [] }]
	};
	const request = vi.fn(async () => Response.json(body));
	expect(await getAttributions(request)).toEqual(body);
	expect(request).toHaveBeenCalledWith('https://api.example.com/attributions', expect.anything());
});

test('keeps the site available when the attribution request fails', async () => {
	expect(await getAttributions(async () => Response.error())).toBeNull();
	expect(await getAttributions(async () => Promise.reject(new Error('offline')))).toBeNull();
});
