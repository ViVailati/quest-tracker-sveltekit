import type { Category } from './stores/quest';

export type QuestCategory = Exclude<Category, 'all'>;

export type Quest = {
	id: string;
	title: string;
	completed: boolean;
	xp: number;
	category: QuestCategory;
};
