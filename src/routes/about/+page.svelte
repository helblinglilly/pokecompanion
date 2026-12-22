<script lang="ts">
	import type { PageData } from './$types';
	let { data }: { data: PageData } = $props();
	import SocialPreview from '$/lib/components/SocialPreview.svelte';
</script>

<SocialPreview
	title="About"
	previewImage="https://static.pokecompanion.com/social-previews/about.png"
/>

<div class="gap-4 grid">
	<span>
		<img
			src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/201-question.png"
			alt="Questionmark Incognito"
		/>
		<h1 class="h1">About Pokécompanion</h1>
	</span>

	<section>
		<h2 class="h2">Why Pokécompanion?</h2>
		<p>
			The world of Pokémon is gigantic. With a massive community, all sorts of spin-off games,
			movies, animes, creepypastas and so much more, there is huge amount of information present on
			the internet.
		</p>

		<p>
			As wonderful as that is, it makes finding even basic information like "at what level does this
			Pokémon evolve" hard to answer sometimes. This is where the Pokécompanion comes in.
		</p>

		<p>
			This website, and the way it displays content, has been focussed around the mainline Pokémon
			games from Generations 1 through 9. Selecting a specific game from the "Options" menu will
			narrow information down to just that specific game as good as possible.
		</p>

		<p>
			The idea is, that when you're sat down and need a specific bit of information, you should be
			able to find it here quickly with minimal effort and scrolling required.
		</p>

		<p>
			And finally, I grew up playing Pokémon games in German before emigrating to the UK and now
			playing them in English. So I wanted to add the ability to search in multiple languages. In
			the near future, languages other than English and German will be supported too.
		</p>
	</section>

	<section id="legal">
		<h2 class="h2">Legal</h2>
		{#if data.attributions}
			{#each data.attributions.disclaimers as notice}
				<p>{notice}</p>
			{/each}
			{#each data.attributions.sections as section}
				<h3 class="h3">{section.title}</h3>
				{#each section.entries as entry}
					<p>
						{entry.description}
						{#if entry.url.startsWith('https://')}
							<a href={entry.url}>{entry.label}</a>
						{/if}
					</p>
				{/each}
			{/each}
		{:else}
			<p>
				Legal information is temporarily unavailable. <a data-sveltekit-reload href="/about#legal"
					>Try again</a
				>
			</p>
		{/if}
	</section>
</div>

<style>
	@media screen and (min-width: 768px) {
		div {
			padding-left: 10%;
			padding-right: 10%;
		}
	}

	span {
		display: inline-flex;
		width: 100%;
	}
	span > h1 {
		text-align: center;
		padding-bottom: 0;
		margin-top: auto;
		margin-bottom: auto;
		gap: var(--space-4);
		min-width: fit-content;
	}

	@media screen and (max-width: 523px) {
		span {
			display: block;
		}

		img {
			margin-left: auto;
			margin-right: auto;
		}
	}

	section > p:not(:last-child) {
		margin-bottom: var(--space-3);
	}
</style>
