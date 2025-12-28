<script lang="ts">
	import { browser } from '$app/environment';
	import { QUEST_LOCAL_STORAGE_KEY } from '$lib/constants';
	import questStore, { currentLevel } from '$lib/stores/quest';
	import leveledUpStore from '$lib/stores/leveledUpStore';
	import favicon from '$lib/assets/favicon.svg';
	import '../app.css';

	let { children } = $props();
	let previousLevel = $state($currentLevel);

	$effect(() => {
		if (browser) {
			localStorage.setItem(QUEST_LOCAL_STORAGE_KEY, JSON.stringify($questStore));
		}
	});

	$effect(() => {
		if ($currentLevel > previousLevel) {
			leveledUpStore.set(true);
		}
		previousLevel = $currentLevel;
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>quest tracker</title>
</svelte:head>

<nav class="navbar">
	<a class="btn nav-btn" href="/">Home</a>
	<a class="btn nav-btn" href="/quests">Quests</a>
	<a class="btn nav-btn" href="/stats">Stats</a>
	<a class="btn nav-btn" href="/create">Create</a>
</nav>

{@render children()}

<style>
	a {
		display: inline-block;
		text-decoration: none;
		border: none;
		cursor: pointer;
		color: white;
	}

	.navbar {
		display: flex;
		gap: 20px;
		padding-left: 20px;
	}

	.nav-btn {
		padding: 10px 20px;
	}
</style>
