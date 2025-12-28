import { XP_BREAKPOINTS } from '$lib/constants';
import questStore from '$lib/stores/quest/quest';
import { derived } from 'svelte/store';

export const currentXp = derived<typeof questStore, number>(questStore, ($quests) =>
	$quests.filter((q) => q.completed).reduce((sum, q) => sum + q.xp, 0)
);
export const currentLevel = derived(currentXp, ($xp) => {
	let currentLevel = 0;

	while (currentLevel < XP_BREAKPOINTS.length && $xp >= XP_BREAKPOINTS[currentLevel]) {
		currentLevel++;
	}

	return currentLevel;
});
