import { addQuest, handleQuestClick, resetDailyQuests } from '$lib/stores/quest/helpers';
import { currentLevel, currentXp } from './derivedStores';
import questStore, { CATEGORIES, type Category } from './quest';

export default questStore;
export {
	addQuest,
	CATEGORIES,
	currentLevel,
	currentXp,
	handleQuestClick,
	resetDailyQuests,
	type Category
};
