<script lang="ts">
  import { SliderControl as SliderControlPrimitive, type SliderState } from "@ui-sdk/svelte/slider"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let { class: className, ...rest }: PartProps<"div", SliderState> = $props()
</script>

<SliderControlPrimitive
  class={cn("row h-md wfull touch-none ycenter select-none", className)}
  {...rest}
/>