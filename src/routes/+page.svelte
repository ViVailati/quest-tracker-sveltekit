<script lang="ts">
	import ProgressBarContainer from '$lib/ProgressBarContainer.svelte';
	import leveledUpStore from '$lib/stores/leveledUpStore';
</script>

<header>
	<h1>quest tracker</h1>
</header>

<main>
	<ProgressBarContainer />

	{#if $leveledUpStore}
		<div>
			<span>you just leveled up!</span>
			<button class="btn" onclick={() => leveledUpStore.set(false)}>close</button>
		</div>
	{/if}
</main>

<style>
	header {
		display: flex;
		justify-content: center;
	}

	h1 {
		background-image: linear-gradient(to left, #fff, var(--soothing-pink) 66%);
		background-clip: text;
		color: transparent;
	}
</style>
