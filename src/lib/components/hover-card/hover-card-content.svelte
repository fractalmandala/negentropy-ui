<script lang="ts" generics="Payload = unknown">
  import {
    HoverCardContent as HoverCardContentPrimitive,
    type HoverCardContentProps,
    type HoverCardContentState,
  } from "@ui-sdk/svelte/hover-card"
  import { cn } from "#lib/utils/cn"
  import type { PartPropsPortable } from "#lib/utils/part-render"

  let {
    class: className,
    ...rest
  }: PartPropsPortable<"div", HoverCardContentState<Payload>> & HoverCardContentProps = $props()
</script>

<HoverCardContentPrimitive
  class={cn(
    "box z-modal w-72 max-w-view gap-sm radius-bs border bg-surface pad-bs text-md text-primary shad-xl",
    className,
  )}
  {...rest}
/>