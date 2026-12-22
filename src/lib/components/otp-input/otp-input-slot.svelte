<script lang="ts">
  import {
    OTPInputSlot as OTPInputSlotPrimitive,
    type OTPInputSlotProps,
    type OTPInputSlotState,
  } from "@ui-sdk/svelte/otp-input"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let { class: className, ...rest }: PartProps<"div", OTPInputSlotState> & OTPInputSlotProps = $props()
</script>

<OTPInputSlotPrimitive
  class={cn(
    "relative grid h-xl square center border bg-surface text-bs tabular-nums text-primary",
    className,
  )}
  {...rest}
/>