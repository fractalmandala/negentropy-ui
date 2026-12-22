<script lang="ts">
  import { SwitchThumb as SwitchThumbPrimitive, type SwitchThumbState } from "@ui-sdk/svelte/switch"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"span", SwitchThumbState> = $props()
</script>

<SwitchThumbPrimitive
  class={cn(
    "pointer-none row ycenter xcenter radius-full shad-sm",
    className,
  )}
  {...rest}
/>