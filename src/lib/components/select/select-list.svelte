<script lang="ts">
  import { SelectList as SelectListPrimitive, type SelectContentState } from "@ui-sdk/svelte/select"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let { class: className, ...rest }: PartProps<"div", SelectContentState> = $props()
</script>

<SelectListPrimitive
  class={cn("hmin0 grow scroll-pad-sm scroll-y overscroll-contain focus-none", className)}
  {...rest}
/>