<script lang="ts">
	type ProgressBarProps = {
		percentage: number;
	};

	const { percentage }: ProgressBarProps = $props();
</script>

<div class="progress">
	<div class="progress-value" style:width="{percentage}%"></div>
</div>

<style>
	.progress {
		background: rgba(255, 255, 255, 0.1);
		border-radius: 100px;
		display: flex;
		justify-content: flex-start;
		align-items: center;
		position: relative;
		padding: 0 5px;
		width: 300px;
		height: 40px;
	}

	.progress-value {
		background: linear-gradient(to left, #fff, var(--soothing-pink) 66%);
		border-radius: 100px;
		height: 30px;
		width: 0;
		transition-property: width;
		transition-duration: 300ms;
	}
</style>
