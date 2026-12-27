<script lang="ts">
	import { enhance } from '$app/forms';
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
	let submitting = $state(false);
	let remainingCharacters = $derived(maxLength - freetext.length);
</script>

<form
	method="POST"
	use:enhance={() => {
		submitting = true;
		return async ({ result, update }) => {
			submitting = false;
			if (result.type === 'success') {
				addNotification({ message: 'Got it! Thanks for your input!', level: 'success' });
				freetext = '';
				goto('/');
			} else {
				const error =
					result.type === 'failure' ? result.data?.error : 'Something went wrong, please try again';
				addNotification({ message: String(error), level: 'failure' });
				await update({ reset: false });
			}
		};
	}}
>
	<p>Please leave any feedback below.</p>

	<label for={textareaId}>Your message</label>
	<textarea id={textareaId} name="message" maxlength={maxLength} bind:value={freetext} {placeholder}
	></textarea>
	<p class="character-count">{remainingCharacters} characters left</p>

	<Button variant="accent" type="submit" isDisabled={submitting || !freetext.trim()}>
		{submitting ? 'Sending…' : 'Submit Feedback'}
	</Button>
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
