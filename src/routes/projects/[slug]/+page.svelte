<script lang="ts">
	import ScrollReveal from '$lib/components/ScrollReveal.svelte';
	import ProjectThumb from '$lib/components/ProjectThumb.svelte';
	import { projects } from '$lib/data/projects';

	let { data } = $props();
	let project = $derived(data.project);
	let next = $derived(projects[(projects.findIndex((p) => p.slug === project.slug) + 1) % projects.length]);
</script>

<svelte:head>
	<title>{project.title} / vishal thamaraimanalan</title>
	<meta name="description" content={project.summary} />
</svelte:head>

<article class="project">
	<a href="/projects" class="back"><span class="back-arrow">&larr;</span> projects</a>

	<ScrollReveal>
		<h1>{project.title}</h1>
		<p class="meta">
			{project.timeline} &nbsp;/&nbsp; {project.type} &nbsp;/&nbsp; {project.stack.join(', ')}
		</p>
		<p class="links">
			{#if project.live}
				<a href={project.live} target="_blank" rel="noopener noreferrer">
					{project.live.includes('github.com') ? 'download' : 'visit site'}<span class="arrow"> &nearr;</span>
				</a>
			{/if}
			{#if project.github}
				<a href={project.github} target="_blank" rel="noopener noreferrer">
					source<span class="arrow"> &nearr;</span>
				</a>
			{/if}
		</p>
	</ScrollReveal>

	<ScrollReveal delay={60}>
		<div class="hero"><ProjectThumb {project} ratio="16 / 9" /></div>
	</ScrollReveal>

	<ScrollReveal delay={60}>
		<div class="text">
			{#each project.description as para}
				<p>{para}</p>
			{/each}
		</div>
	</ScrollReveal>

	<ScrollReveal>
		<section class="learned">
			<h2>what i learned</h2>
			{#each project.insights as insight}
				<p>{insight}</p>
			{/each}
		</section>
	</ScrollReveal>

	{#if project.gallery?.length}
		<div class="gallery">
			{#each project.gallery as src}
				<ScrollReveal>
					<img {src} alt="{project.title} screenshot" loading="lazy" />
				</ScrollReveal>
			{/each}
		</div>
	{/if}

	<a href="/projects/{next.slug}" class="next">
		<span class="next-label">next project</span>
		<span class="next-title">{next.title} <span class="next-arrow">&rarr;</span></span>
	</a>
</article>

<style>
	.project {
		max-width: 53rem;
		margin: 0 auto;
		padding: 3rem 2rem 6rem;
		width: 100%;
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

	h1 {
		margin: 2rem 0 0.75rem;
		text-wrap: balance;
	}

	.meta {
		font-size: 0.9375rem;
		color: var(--txt-3);
		margin: 0;
	}

	.links {
		display: flex;
		gap: 1.5rem;
		margin: 1.25rem 0 2.5rem;
	}

	.links a {
		color: var(--txt-0);
		text-decoration: underline var(--bg-4) 1px;
		text-underline-offset: 5px;
		transition: text-decoration-color 0.2s var(--ease);
	}

	.links a:hover {
		text-decoration-color: var(--txt-0);
	}

	.arrow {
		display: inline-block;
		transition: transform 0.2s var(--ease);
	}

	.links a:hover .arrow {
		transform: translate(2px, -2px);
	}

	.text {
		max-width: 38rem;
		margin-top: 3rem;
	}

	.text p {
		color: var(--txt);
		margin: 0 0 1.25rem;
	}

	.learned {
		max-width: 38rem;
		margin-top: 3rem;
		padding-top: 2rem;
		border-top: 1px solid var(--bg-3);
	}

	.learned h2 {
		font-size: 1.25rem;
		margin: 0 0 1rem;
	}

	.learned p {
		color: var(--txt);
		margin: 0 0 1.25rem;
	}

	.gallery {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
		margin-top: 3rem;
	}

	.gallery img {
		width: 100%;
		border: 1px solid var(--bg-3);
		border-radius: 6px;
	}

	.next {
		display: block;
		margin-top: 5rem;
		padding-top: 1.5rem;
		border-top: 1px solid var(--bg-3);
	}

	.next-label {
		display: block;
		font-size: 0.8125rem;
		color: var(--txt-3);
	}

	.next-title {
		display: block;
		margin-top: 0.25rem;
		font-size: 1.5rem;
		font-weight: 500;
		letter-spacing: -0.02em;
		color: var(--txt-0);
	}

	.next-arrow {
		display: inline-block;
		transition: transform 0.25s var(--ease-out);
	}

	.next:hover .next-arrow {
		transform: translateX(0.3em);
	}

	.next:focus-visible,
	.links a:focus-visible {
		outline: 2px solid var(--blue);
		outline-offset: 4px;
	}

	@media (max-width: 760px) {
		.project {
			padding: 2rem 1.5rem 4rem;
		}

		.meta {
			line-height: 1.6;
		}
	}
</style>
