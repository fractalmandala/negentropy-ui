<script lang="ts">
  import {
    CalendarPrevious as CalendarPreviousPrimitive,
    type CalendarStepState,
  } from "@ui-sdk/svelte/calendar"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"
  import { defineVariants } from "#lib/utils/variants"

  const styles = defineVariants({
    base: "inline-flex h-lg square shrink-0 ycenter xcenter radius-md icon",
    variants: {
      tone: {
        ghost: "text-muted hover-bg-panel hover-text-primary",
        outline: "border text-muted hover-bg-panel hover-text-primary",
        solid: "themed hover-bg-theme",
      },
    },
    defaults: { tone: "ghost" },
  })

  let {
    tone = "ghost",
    class: className,
    ...rest
  }: PartProps<"button", CalendarStepState> & {
    tone?: "ghost" | "outline" | "solid"
  } = $props()
</script>

<CalendarPreviousPrimitive class={cn(styles({ tone }), className)} {...rest} />