<script lang="ts">
	type NumberProps = {
		value: number;
	};

	const { value }: NumberProps = $props();
</script>

<span class="number">{value}</span>

<style>
	.number {
		color: var(--soothing-pink);
	}
</style>
