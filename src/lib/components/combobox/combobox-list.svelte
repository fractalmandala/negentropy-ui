<script lang="ts">
  import { ComboboxList as ComboboxListPrimitive, type ComboboxContentState } from "@ui-sdk/svelte/combobox"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let { class: className, ...rest }: PartProps<"div", ComboboxContentState> = $props()
</script>

<ComboboxListPrimitive
  class={cn("hmin0 grow scroll-pad-sm scroll-y overscroll-contain focus-none", className)}
  {...rest}
/>