<script lang="ts">

	import '../app.css';
	import '@fractaldesign/fractalstyler/styles';
	import { page } from '$app/state';
	import { route } from '#site/routes.js'
	import registry from '#lib/registry.json';
	import { modeScript } from '#site/mode/mode.svelte.ts';
	import ModeToggle from '#site/mode/ModeToggle.svelte';
	import '#site/sitestyle.sass';
	import { Menu, X, Moon, Sun, Search } from '@lucide/svelte';

	let { children } = $props();

	let sidebarOpen = $state(false);
	let query = $state('');
	let theme = $state<'dark' | 'light'>('light');

	const isDocs = $derived(route.isSegmentAt(0, 'documentation'))

	$effect(() => {
		if (typeof document !== 'undefined') {
			document.documentElement.dataset.theme = theme;
		}
	});

	const grouped = $derived.by(() => {
		const q = query.trim().toLowerCase();
		const match = (c: { name: string; slug: string; description: string }) =>
			!q ||
			c.name.toLowerCase().includes(q) ||
			c.slug.includes(q) ||
			c.description.toLowerCase().includes(q);
		return registry.categories
			.map((cat) => ({
				cat,
				items: registry.components.filter((c) => c.category === cat && match(c))
			}))
			.filter((g) => g.items.length > 0);
	});

	const current = $derived(page.url.pathname);

	const guides = [
		{ href: '/documentation', label: 'Overview' },
		{ href: '/documentation/getting-started', label: 'Getting started' },
		{ href: '/documentation/theming', label: 'Theming' },
		{ href: '/documentation/patterns', label: 'Usage patterns' }
	];

	// Section ids match <Section id> in each md page; the validator gates keep
	// component pages on this exact set and guides on their own list.
	type TocEntry = { id: string; title: string };

	const COMPONENT_TOC: TocEntry[] = [
		{ id: 'installation', title: 'Installation' },
		{ id: 'usage', title: 'Usage' },
		{ id: 'demos', title: 'Demos' },
		{ id: 'variants', title: 'Variants' },
		{ id: 'api', title: 'API reference' },
		{ id: 'accessibility', title: 'Accessibility' }
	];

	const GUIDE_TOC: Record<string, TocEntry[]> = {
		'getting-started': [
			{ id: 'overview', title: 'Overview' },
			{ id: 'requirements', title: 'Requirements' },
			{ id: 'installation', title: 'Installation' },
			{ id: 'first-component', title: 'Your first component' },
			{ id: 'next-steps', title: 'Next steps' }
		],
		theming: [
			{ id: 'overview', title: 'How the theme works' },
			{ id: 'tokens', title: 'The tokens' },
			{ id: 'themes', title: 'Dark and light' },
			{ id: 'customization', title: 'Customizing' }
		],
		patterns: [
			{ id: 'overview', title: 'The shape' },
			{ id: 'parts', title: 'Root and parts' },
			{ id: 'styling', title: 'Class merging and variants' },
			{ id: 'snippets', title: 'render and children snippets' },
			{ id: 'controlled', title: 'Controlled state' },
			{ id: 'state', title: 'Styling from data attributes' }
		]
	};

	const docSlug = $derived(current.slice('/documentation/'.length));
	const toc = $derived(current === '/documentation' ? [] : (GUIDE_TOC[docSlug] ?? COMPONENT_TOC));

	let activeSection = $state('');

	$effect(() => {
		const entries = toc;
		if (typeof document === 'undefined' || entries.length === 0) return;
		const sections = entries
			.map((e) => document.getElementById(e.id))
			.filter((el): el is HTMLElement => el !== null);
		if (sections.length === 0) return;
		const observer = new IntersectionObserver(
			(records) => {
				for (const r of records) {
					if (r.isIntersecting) {
						activeSection = r.target.id;
						break;
					}
				}
			},
			{ rootMargin: '0px 0px -70% 0px' }
		);
		for (const s of sections) observer.observe(s);
		return () => observer.disconnect();
	});
</script>

<svelte:head>
	{@html `<script>${modeScript()}<\/script>`}
</svelte:head>

<div class="app-shell">
	<!-- Top bar -->
	<header class="app-header bg-main wfull row ycenter gap-bs bb">
		<a class="logo-link row ycenter gap-sm" href="/">
			<img class="logomotif" src="/images/negentropy-black.webp" alt="logomotif" />
		</a>
		<div class="row ycenter gap-bs grow"></div>
		<div class="row ycenter gap-bs">
			<nav class="row header-nav gap-bs ycenter">
				<a href="/documentation">DOCUMENTATION</a>
			</nav>
			<div class="row ycenter gap-xs">
				<button
				type="button"
				class="btn-header-menu"
				onclick={() => (sidebarOpen = !sidebarOpen)}
				aria-label="Toggle navigation"
			>
				{#if sidebarOpen}<X size={18} />{:else}<Menu size={18} />{/if}
			</button>
			<ModeToggle/>
			</div>
		</div>
	</header>
	<main class="app-main bg-main">
		{#if isDocs}
		<aside class="sidebar-left px-bs py-2xl">
			<div class="box gap-lg">
				<input
					type="search"
					bind:value={query}
					placeholder="Search components…"
					class="w-full rounded-md border border-line bg-surface py-2 pl-9 pr-3 text-sm text-fg placeholder:text-faint focus-visible:outline-2 focus-visible:outline-ring"
					aria-label="Search components"
				/>
			<nav class="nav-section">
				<span class="nav-header text-muted">GUIDES</span>
				<div class="box">
					{#each guides as g (g.href)}
						{@const active = current === g.href}
						<a class="nav-link-sm" href={g.href}>
							{g.label}
						</a>
					{/each}
				</div>
			</nav>
			{#each grouped as group (group.cat)}
				<nav class="nav-section">
					<span class="nav-header text-muted">{group.cat}</span>
					<div class="box">
						{#each group.items as c (c.slug)}
							{@const active = current === `/documentation/${c.slug}`}
							<a class="nav-link-sm" href={`/documentation/${c.slug}`}>
								{c.name}
							</a>
						{/each}
					</div>
				</nav>
			{/each}
			</div>
		</aside>
		{/if}
		<section class="main-section">
			{@render children()}
		</section>
		{#if isDocs}
		<aside class="sidebar-right px-bs py-2xl">
			{#if toc.length > 0}
				<nav class="box gap-sm">
					<span class="nav-header text-muted">ON THIS PAGE</span>
					<div class="box">
						{#each toc as s (s.id)}
							<a
								class="nav-link-sm toc-link"
								href={`#${s.id}`}
								aria-current={activeSection === s.id ? 'true' : undefined}
							>
								{s.title}
							</a>
						{/each}
					</div>
				</nav>
			{/if}
		</aside>
		{/if}
	</main>
</div>

<style>
	.toc-link[aria-current='true'] {
		color: var(--color-accent);
	}
</style>
