import { browser } from '$app/environment';
import { QUEST_LOCAL_STORAGE_KEY } from '$lib/constants';
import type { Quest } from '$lib/types';
import { writable } from 'svelte/store';

export const CATEGORIES = ['all', 'daily', 'weekly', 'side'] as const;

export type Category = (typeof CATEGORIES)[number];

export const filterCategory = writable<Category>('all');

const quests: Quest[] = [
	{
		id: crypto.randomUUID(),
		title: 'Pet 3 cats today',
		completed: false,
		xp: 10,
		category: 'daily'
	},
	{
		id: crypto.randomUUID(),
		title: 'Drink 8 glasses of water',
		completed: false,
		xp: 15,
		category: 'daily'
	},
	{
		id: crypto.randomUUID(),
		title: 'Write code for 30 minutes',
		completed: true,
		xp: 20,
		category: 'weekly'
	},
	{
		id: crypto.randomUUID(),
		title: 'Touch grass (go outside)',
		completed: false,
		xp: 25,
		category: 'side'
	},
	{
		id: crypto.randomUUID(),
		title: 'Learn something new',
		completed: false,
		xp: 30,
		category: 'side'
	}
];

const stored = browser ? localStorage.getItem(QUEST_LOCAL_STORAGE_KEY) : null;
const initial = stored ? JSON.parse(stored) : quests;

const questStore = writable<Quest[]>(initial);

export default questStore;
