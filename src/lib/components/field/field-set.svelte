<script lang="ts">
  import {
    FieldSet as FieldSetPrimitive,
    type FieldSetOptions,
    type FieldSetState,
  } from "@ui-sdk/svelte/field"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let { class: className, ...rest }: PartProps<"fieldset", FieldSetState> & FieldSetOptions = $props()
</script>

<FieldSetPrimitive
  class={cn("box wfull min0 gap-bs border-none pad-none", className)}
  {...rest}
/>