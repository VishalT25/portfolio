<script lang="ts">
	import ScrollReveal from '$lib/components/ScrollReveal.svelte';
	import ProjectThumb from '$lib/components/ProjectThumb.svelte';
	import { projects } from '$lib/data/projects';
</script>

<svelte:head>
	<title>projects / vishal thamaraimanalan</title>
	<meta name="description" content="Apps, tools and machine learning projects by Vishal Thamaraimanalan." />
</svelte:head>

<section class="projects">
	<a href="/" class="back"><span class="back-arrow">&larr;</span> back</a>

	<ScrollReveal>
		<h1>projects</h1>
	</ScrollReveal>

	<div class="grid">
		{#each projects as project, i}
			<ScrollReveal delay={(i % 2) * 80}>
				<a href="/projects/{project.slug}" class="item">
					<ProjectThumb {project} />
					<div class="meta">
						<h2>{project.title}</h2>
						<span class="date">{project.timeline}</span>
					</div>
					<p class="summary">{project.summary}</p>
					<p class="stack">{project.stack.join(', ')}</p>
				</a>
			</ScrollReveal>
		{/each}
	</div>
</section>

<style>
	.projects {
		max-width: 64rem;
		margin: 0 auto;
		padding: 3rem 2rem 6rem;
		width: 100%;
	}

	h1 {
		margin: 2rem 0 3rem;
	}

	.back {
		font-family: var(--font-mono);
		font-size: 1rem;
		color: var(--txt-3);
		display: inline-flex;
		align-items: center;
		transition: color 0.2s var(--ease);
	}

	.back:hover {
		color: var(--txt-0);
	}

	.back-arrow {
		display: inline-block;
		margin-right: 0.5ch;
		transition: transform 0.2s var(--ease);
	}

	.back:hover .back-arrow {
		transform: translateX(-0.3em);
	}

	.grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 3.5rem 2.5rem;
	}

	.item {
		display: block;
		border-radius: 6px;
	}

	.item :global(.thumb) {
		transition: border-color 0.25s var(--ease);
	}

	.item :global(.thumb > img) {
		transition: transform 0.6s var(--ease-out);
	}

	.item:hover :global(.thumb),
	.item:focus-visible :global(.thumb) {
		border-color: var(--txt-3);
	}

	.item:hover :global(.thumb > img) {
		transform: scale(calc(var(--zoom) * 1.03));
	}

	.item:focus-visible {
		outline: 2px solid var(--blue);
		outline-offset: 6px;
	}

	.meta {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 1rem;
		margin-top: 1rem;
	}

	h2 {
		font-size: 1.25rem;
		margin: 0;
		text-decoration: underline transparent 1px;
		text-underline-offset: 5px;
		transition: text-decoration-color 0.2s var(--ease);
	}

	.item:hover h2 {
		text-decoration-color: var(--txt-3);
	}

	.date {
		font-size: 0.8125rem;
		color: var(--txt-3);
		white-space: nowrap;
		font-variant-numeric: tabular-nums;
	}

	.summary {
		font-size: 0.9375rem;
		line-height: 1.65;
		color: var(--txt-2);
		margin: 0.5rem 0 0;
		max-width: 34rem;
	}

	.stack {
		font-size: 0.8125rem;
		color: var(--txt-3);
		margin: 0.5rem 0 0;
	}

	@media (max-width: 760px) {
		.projects {
			padding: 2rem 1.5rem 4rem;
		}

		.grid {
			grid-template-columns: 1fr;
			gap: 3rem;
		}
	}
</style>
