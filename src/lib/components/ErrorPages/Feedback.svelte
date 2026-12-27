<script lang="ts">
	import { Logger } from '$/debt/log';
	import { addNotification } from '$/features/notifications/notifications';
	import Button from '$/ui/atoms/Button.svelte';
	import { goto } from '$app/navigation';

	interface Props {
		placeholder?: string;
	}

	const maxLength = 2000;
	const textareaId = 'feedback-message';

	let { placeholder = 'What are your thoughts?' }: Props = $props();
	let freetext = $state('');
	let remainingCharacters = $derived(maxLength - freetext.length);

	const onSubmit = async (event: SubmitEvent) => {
		event.preventDefault();

		const message = freetext.trim();

		if (!message) {
			return;
		}

		Logger.addPageAction('UserFeedback', {
			message
		});
		addNotification({ message: 'Got it! Thanks for your input!', level: 'success' });
		freetext = '';
		goto('/');
	};
</script>

<form onsubmit={onSubmit}>
	<p>Please leave any feedback below.</p>

	<label for={textareaId}>Your message</label>
	<textarea id={textareaId} maxlength={maxLength} bind:value={freetext} {placeholder}></textarea>
	<p class="character-count">{remainingCharacters} characters left</p>

	<Button variant="accent" type="submit" isDisabled={!freetext.trim()}>Submit Feedback</Button>
</form>

<style>
	form {
		display: grid;
		gap: 1rem;
	}

	form > p:first-child {
		margin: 0;
	}

	label {
		font-weight: 700;
		margin-top: 0.25rem;
	}

	textarea {
		box-sizing: border-box;
		width: 100%;
		min-height: 12rem;
		padding: 0.875rem 1rem;
		border: 1px solid var(--color-control-border);
		border-radius: var(--radius-control);
		background-color: var(--color-control);
		color: var(--color-text);
		font: inherit;
		line-height: 1.5;
		resize: vertical;
	}

	textarea::placeholder {
		color: var(--color-text);
		opacity: 0.65;
	}

	textarea:focus-visible {
		border-color: var(--color-accent);
		outline: 2px solid var(--color-accent);
		outline-offset: 2px;
	}

	.character-count {
		margin: -0.5rem 0 0;
		color: var(--color-text);
		font-size: 0.85rem;
		opacity: 0.7;
		text-align: right;
	}
</style>
