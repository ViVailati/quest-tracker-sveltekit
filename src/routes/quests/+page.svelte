<script lang="ts">
	import QuestList from '$lib/QuestList.svelte';
	import questStore from '$lib/stores/quest';
	import { handleQuestClick, resetDailyQuests } from '$lib/stores/quest/helpers';
</script>

<main>
	<QuestList quests={$questStore} {handleQuestClick} handleResetDailyQuests={resetDailyQuests} />
</main>
