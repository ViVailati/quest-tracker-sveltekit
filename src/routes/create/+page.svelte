<script lang="ts">
	import { goto } from '$app/navigation';
	import { CATEGORIES } from '$lib/stores/quest';
	import { addQuest } from '$lib/stores/quest';
	import type { QuestCategory } from '$lib/types';

	let title = $state('');
	let selectedCategory = $state('');
	let xp = $state(0);

	const resetState = () => {
		title = '';
		selectedCategory = '';
		xp = 0;
	};

	const handleSubmit = () => {
		if (title === '') {
			alert('no title on your quest, please add a title');
			return;
		}

		if (selectedCategory === '') {
			alert('please select a category from the options');
			return;
		}

		addQuest({
			id: crypto.randomUUID(),
			title,
			category: selectedCategory as QuestCategory,
			xp,
			completed: false
		});

		resetState();

		goto('/quests');
	};
</script>

<main>
	<h2>add quest</h2>

	<div class="quest-form">
		<input class="input" type="text" id="title" placeholder="title" bind:value={title} />

		<div class="quest-form-row">
			<select class="input category-input" id="category" bind:value={selectedCategory}>
				<option value="">category</option>
				{#each CATEGORIES as category}
					<option value={category}>{category}</option>
				{/each}
			</select>

			<input class="input xp-input" type="number" id="xp" bind:value={xp} />
		</div>
	</div>

	<button onclick={handleSubmit} class="btn submit-btn">add quest</button>
</main>

<style>
	.input {
		background-color: #212121;
		border: 1px solid var(--soothing-pink);
		border-radius: 10px;
		padding: 10px;
		width: 350px;
	}

	.input:focus {
		outline-color: var(--soothing-pink);
		background-color: #212121;
		color: #e8e8e8;
	}

	.category-input {
		width: 200px;
	}

	.xp-input {
		width: 100px;
	}

	.quest-form {
		display: flex;
		flex-direction: column;
		gap: 20px;
	}

	.quest-form-row {
		display: flex;
		flex-direction: row;
		justify-content: space-between;
	}

	.submit-btn {
		margin-top: 20px;
		padding: 10px;
	}

	main {
		gap: 0;
	}
</style>
