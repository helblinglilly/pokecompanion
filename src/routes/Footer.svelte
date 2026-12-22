<script lang="ts">
	import type { LayoutData } from './$types';

	let { attributions }: Pick<LayoutData, 'attributions'> = $props();
</script>

<footer>
	<div class="columns md:gap-2">
		<div class="column footer-column grid justify-center md:block md:text-left">
			<div class="w-full text-center">
				<a href="/about">About</a>
			</div>
			<div class="w-full text-center">
				<a href="/privacy/policy">Privacy Policy</a>
			</div>
		</div>
		<div class="column footer-column grid text-center">
			{#each attributions?.providers ?? [] as provider}
				{#if provider.url.startsWith('https://')}
					<div class="inline-flex text-center justify-center">
						<p>Powered by</p>
						&nbsp;
						<a href={provider.url} class="underline">{provider.name}</a>
					</div>
				{/if}
			{/each}

			<div class="inline-grid lg:inline-flex text-center justify-center">
				<p class="hidden lg:block built-at-label">Built at</p>
				<p class="hidden lg:block">&nbsp</p>
				<a href="https://github.com/helblinglilly/pokecompanion" class="underline"
					>github.com/helblinglilly/pokecompanion</a
				>
			</div>
			<a href="https://ko-fi.com/X8X710K2JH" target="_blank" class="grid justify-center p-2"
				><img
					class="kofi-button"
					src="/kofi_button_red.png"
					alt="Buy Me a Coffee at ko-fi.com"
				/></a
			>
		</div>

		<div id="disclaimer" class="column">
			{#each attributions?.disclaimers ?? [] as notice}
				<p>{notice}</p>
			{:else}
				<a href="/about#legal">Legal information</a>
			{/each}
		</div>
	</div>
</footer>

<style>
	footer {
		display: grid;
		/* text-align: center; */
		background-color: var(--grey-primary);
		position: relative;
		bottom: 0;
		min-height: 12vh;
		padding: 1vh;
	}

	.footer-column {
		padding: 0;
	}

	.built-at-label {
		text-wrap: nowrap;
	}

	.kofi-button {
		height: 24px;
		border: 0;
	}

	:global(.dark-theme) footer {
		background-color: #3d3938d2;
	}

	:global(.light-theme) p {
		color: #000;
	}

	:global(.dark-theme) p {
		color: #bfbcbc;
	}
	:global(.dark-theme) a {
		color: #bfbcbc;
	}

	p,
	a {
		font-size: smaller;
	}

	@media screen and (max-width: 768px) {
		#disclaimer {
			padding-top: 2rem;
		}
	}
</style>
