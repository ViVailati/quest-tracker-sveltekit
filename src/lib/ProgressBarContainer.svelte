<script lang="ts">
	import Number from './Number.svelte';
	import ProgressBar from './ProgressBar.svelte';
	import { currentLevel, currentXp } from '$lib/stores/quest';
	import { XP_BREAKPOINTS } from '$lib/constants';

	let previousBreakpoint = $derived(XP_BREAKPOINTS[$currentLevel - 1]);
	let nextLevelXp = $derived(XP_BREAKPOINTS[$currentLevel]);
	let percentage = $derived((($currentXp - previousBreakpoint) * 100) / nextLevelXp);
</script>

<div class="progress-bar-container">
	<span>LVL: <Number value={$currentLevel} /></span>

	<span><Number value={$currentXp} /> XP</span>

	<ProgressBar {percentage} />

	<span><span class="number">{nextLevelXp}</span> XP</span>
</div>

<style>
	.progress-bar-container {
		display: flex;
		flex-direction: row;
		align-items: center;
		width: 100%;
		gap: 12px;
	}
</style>
