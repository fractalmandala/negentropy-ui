<script lang="ts">
  import { Check, Copy } from "@lucide/svelte"
	import { Highlight, themeStyle, sveltekit } from '@fractaldesign/pop-svelte'

  let { code, lang = "svelte" }: { code: string; lang?: string } = $props()

  let copied = $state(false)
  let timer: ReturnType<typeof setTimeout> | undefined

  async function copy() {
    try {
      await navigator.clipboard.writeText(code)
      copied = true
      clearTimeout(timer)
      timer = setTimeout(() => (copied = false), 1600)
    } catch {
      copied = false
    }
  }
</script>

<div class="box relative overflow-hidden bg-main bt">
  <div class="row ycenter bb wfull xbetween px-bs h-bs">
    <span class="text-xs tt-u text-secondary">{lang}</span>
    <button
      type="button"
      onclick={copy}
      class="ghost row ycenter h-md modern text-sm gap-xs text-secondary"
      aria-label={copied ? "Copied" : "Copy code"}
    >
      {#if copied}
        <Check size={13} aria-hidden="true" /> Copied
      {:else}
        <Copy size={13} aria-hidden="true" /> Copy
      {/if}
    </button>
  </div>
  <pre class="codebox" style={themeStyle(sveltekit)}>
		<Highlight code={code} {lang}/>
	</pre>
</div>

<style>

.codebox {
  overflow-x: auto;       /* overflow-x-auto */
  padding: var(--space-bs);
  font-size: 13px;        /* text-[13px] */
  line-height: 1.625;     /* leading-relaxed */
}

</style>