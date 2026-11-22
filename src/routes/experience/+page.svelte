<script lang="ts">
	import ScrollReveal from '$lib/components/ScrollReveal.svelte';
	import { experience, leadership } from '$lib/data/experience';
</script>

<svelte:head>
	<title>experience / vishal thamaraimanalan</title>
	<meta
		name="description"
		content="Experience at Saku's Kitchen, LUCA Theory and Upper Beaches Bourbon House."
	/>
</svelte:head>

<section class="experience">
	<a href="/" class="back"><span class="back-arrow">&larr;</span> back</a>

	<ScrollReveal>
		<h1>experience</h1>
	</ScrollReveal>

	<div class="roles">
		{#each experience as role, i}
			<ScrollReveal delay={i * 60}>
				<article class="role">
					<div class="when">
						<a
							href={role.website}
							target="_blank"
							rel="noopener noreferrer"
							class="logo"
							aria-label="{role.company} website"
						>
							<img src={role.logo} alt="{role.company} logo" />
						</a>
						<p class="period">{role.period}</p>
						<p class="where">{role.location}</p>
					</div>
					<div class="what">
						<h2>{role.role}</h2>
						<p class="company">
							<a href={role.website} target="_blank" rel="noopener noreferrer">
								{role.company}<span class="arrow"> &nearr;</span>
							</a>
						</p>
						<ul>
							{#each role.bullets as b}
								<li>{b}</li>
							{/each}
						</ul>
						<p class="tools">{role.tags.join(', ')}</p>
					</div>
				</article>
			</ScrollReveal>
		{/each}
	</div>

	<ScrollReveal>
		<div class="activities">
			<h2 class="section-title">leadership &amp; activities</h2>
			<div class="act-grid">
				{#each leadership as l}
					<div>
						<h3>{l.title}</h3>
						<p>{l.body}</p>
					</div>
				{/each}
			</div>
		</div>
	</ScrollReveal>
</section>

<style>
	.experience {
		max-width: 53rem;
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

	.role {
		display: grid;
		grid-template-columns: 11rem minmax(0, 1fr);
		gap: 2rem;
		padding: 2rem 0 2.25rem;
		border-top: 1px solid var(--bg-3);
	}

	.logo {
		display: flex;
		align-items: center;
		justify-content: center;
		height: 4.25rem;
		padding: 0.75rem 1rem;
		margin-bottom: 1rem;
		background: hsl(40, 25%, 96%);
		border-radius: 6px;
		transition: opacity 0.2s var(--ease);
	}

	.logo:hover {
		opacity: 0.85;
	}

	.logo img {
		max-width: 100%;
		max-height: 100%;
		object-fit: contain;
	}

	.company a {
		text-decoration: underline var(--bg-4) 1px;
		text-underline-offset: 4px;
		transition: color 0.2s var(--ease), text-decoration-color 0.2s var(--ease);
	}

	.company a:hover {
		color: var(--txt-0);
		text-decoration-color: var(--txt-0);
	}

	.arrow {
		display: inline-block;
		transition: transform 0.2s var(--ease);
	}

	.company a:hover .arrow {
		transform: translate(2px, -2px);
	}

	.when p {
		margin: 0;
		font-size: 0.875rem;
		line-height: 1.5;
	}

	.period {
		color: var(--txt);
	}

	.where {
		color: var(--txt-3);
		margin-top: 0.25rem !important;
	}

	h2 {
		font-size: 1.25rem;
		margin: 0;
	}

	.company {
		color: var(--txt-2);
		margin: 0.125rem 0 1rem;
		font-size: 1rem;
	}

	ul {
		max-width: 38rem;
	}

	li {
		font-size: 0.9375rem;
		color: var(--txt-2);
		line-height: 1.7;
		padding: 0.25rem 0 0.25rem 1.25rem;
		position: relative;
	}

	li::before {
		content: '\2013';
		position: absolute;
		left: 0;
		color: var(--txt-4);
	}

	.tools {
		font-size: 0.8125rem;
		color: var(--txt-3);
		margin: 0.75rem 0 0;
	}

	.activities {
		border-top: 1px solid var(--bg-3);
		padding-top: 2rem;
		margin-top: 0.5rem;
	}

	.section-title {
		font-size: 1.25rem;
		margin: 0 0 1.5rem;
	}

	.act-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 2rem;
	}

	h3 {
		font-size: 1rem;
		margin: 0 0 0.5rem;
	}

	.act-grid p {
		font-size: 0.875rem;
		color: var(--txt-2);
		line-height: 1.65;
		margin: 0;
	}

	@media (max-width: 760px) {
		.experience {
			padding: 2rem 1.5rem 4rem;
		}

		.role {
			grid-template-columns: 1fr;
			gap: 0.75rem;
		}

		.act-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
