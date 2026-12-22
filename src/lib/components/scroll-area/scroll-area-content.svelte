<script lang="ts">
  import {
    ScrollAreaContent as ScrollAreaContentPrimitive,
    type ScrollAreaState,
  } from "@ui-sdk/svelte/scroll-area"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", ScrollAreaState> = $props()
</script>

<ScrollAreaContentPrimitive class={cn("px-bs py-md text-md text-primary", className)} {...rest} />