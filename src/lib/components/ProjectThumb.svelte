<script lang="ts">
	import type { Project } from '$lib/data/projects';

	interface Props {
		project: Project;
		ratio?: string;
	}

	let { project, ratio = '16 / 10' }: Props = $props();
</script>

<div class="thumb" style="aspect-ratio: {ratio}; --zoom: {project.zoom ?? 1}">
	{#if project.image}
		<img src={project.image} alt="{project.title} screenshot" loading="lazy" />
	{:else}
		<div class="plain">
			{#if project.logo}
				<img class="mark" src={project.logo} alt="{project.title} icon" width="88" height="88" />
			{:else}
				<span class="wordmark">{project.title}</span>
			{/if}
		</div>
	{/if}
</div>

<style>
	.thumb {
		width: 100%;
		overflow: hidden;
		background: var(--bg-2);
		border: 1px solid var(--bg-3);
		border-radius: 6px;
	}

	.thumb > img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: top center;
		transform: scale(var(--zoom));
		transform-origin: top center;
	}

	.plain {
		width: 100%;
		height: 100%;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 2rem;
		text-align: center;
	}

	.mark {
		width: 88px;
		height: 88px;
		object-fit: contain;
		border-radius: 20px;
	}

	.wordmark {
		font-size: clamp(1.5rem, 3vw, 2.25rem);
		font-weight: 700;
		letter-spacing: -0.03em;
		line-height: 1.1;
		color: var(--txt-2);
	}
</style>
