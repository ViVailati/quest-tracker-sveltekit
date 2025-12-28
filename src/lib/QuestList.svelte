<script lang="ts">
	import QuestItem from './QuestItem.svelte';
	import { CATEGORIES } from '$lib/stores/quest';
	import { filterCategory } from './stores/quest/quest';
	import type { Quest } from './types';

	type QuestListProps = {
		quests: Quest[];
		handleQuestClick: (questId: string) => void;
		handleResetDailyQuests: () => void;
	};

	const { quests, handleQuestClick, handleResetDailyQuests }: QuestListProps = $props();

	const filteredQuests: Quest[] = $derived(
		quests.filter((quest) => $filterCategory === 'all' || quest.category === $filterCategory)
	);
</script>

<div class="button-row">
	{#each CATEGORIES as category}
		<button
			class="btn"
			class:active={$filterCategory === category}
			onclick={() => filterCategory.set(category)}
		>
			{category}
		</button>
	{/each}
</div>

<button class="btn reset-button" onclick={handleResetDailyQuests}> reset daily quests </button>

<ul class="list">
	{#each filteredQuests as quest}
		<QuestItem {quest} {handleQuestClick} />
	{/each}
</ul>

<style>
	.list {
		margin: 0;
	}

	.button-row {
		display: flex;
		flex-direction: row;
		gap: 10px;
	}

	.active {
		background-color: var(--soothing-pink);
		color: black;
	}

	.reset-button {
		width: 60%;
		padding: 20px 0;
	}
</style>
