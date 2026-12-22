<script lang="ts">

	import type { Snippet } from 'svelte'

	interface Props {
		isSolo?: boolean,
		children: Snippet,
		className?: string,
	}

	let {
		isSolo = false, children, className = "py-lg"
	}:Props = $props()

</script>

<section class="main-section {className}" class:solo={isSolo}>
	{@render children()}
</section>