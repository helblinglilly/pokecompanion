import type { components } from '$/@types/api';
import { PUBLIC_API_HOST } from '$app/env/public';

export async function getAttributions(runtimeFetch: typeof fetch) {
	try {
		const response = await runtimeFetch(`${PUBLIC_API_HOST}/attributions`, {
			signal: AbortSignal.timeout(3000)
		});
		if (!response.ok) return null;
		return (await response.json()) as components['schemas']['Attributions'];
	} catch {
		return null;
	}
}
