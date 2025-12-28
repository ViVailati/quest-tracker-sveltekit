<script lang="ts">
	import type { Quest } from './types';
	import Number from './Number.svelte';

	type QuestItemProps = {
		quest: Quest;
		handleQuestClick: (questId: string) => void;
	};

	const { quest, handleQuestClick }: QuestItemProps = $props();
</script>

<li class="list-item">
	<input type="checkbox" checked={quest.completed} onclick={() => handleQuestClick(quest.id)} />
	{quest.title}. XP: <Number value={quest.xp} />
</li>

<style>
	.list-item {
		list-style: none;
	}
</style>
