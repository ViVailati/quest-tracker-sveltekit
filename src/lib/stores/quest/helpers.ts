import questStore from '$lib/stores/quest/quest';
import type { Quest } from '$lib/types';

export const handleQuestClick = (questId: string): void => {
	questStore.update((quests) =>
		quests.map((quest) =>
			quest.id === questId ? { ...quest, completed: !quest.completed } : quest
		)
	);
};

export const resetDailyQuests = (): void => {
	questStore.update((quests) =>
		quests.map((quest) => (quest.category === 'daily' ? { ...quest, completed: false } : quest))
	);
};

export const addQuest = (quest: Quest): void => {
	questStore.update((quests) => [...quests, quest]);
};
