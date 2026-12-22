<script lang="ts" generics="T = string, Multiple extends boolean | undefined = false">
  import {
    Listbox as ListboxPrimitive,
    type ListboxOptions,
    type ListboxState,
    type ListboxValue,
  } from "@ui-sdk/svelte/listbox"
  import { cn } from "#lib/utils/cn"
  import type { PartPropsPortable } from "#lib/utils/part-render"

  let {
    value = $bindable(),
    class: className,
    ...rest
  }: PartPropsPortable<"div", ListboxState> & ListboxOptions<T, Multiple> = $props()
</script>

<!-- The adapter types value as unknown, so the binding narrows it back to this list's value. -->
<ListboxPrimitive
  bind:value={() => value, (next) => (value = next as ListboxValue<T, Multiple> | undefined)}
  class={cn(
    "box max-h-72 wfull scroll-y overscroll-contain radius-bs border bg-surface pad-xs text-md text-primary shad-sm",
    className,
  )}
  {...rest}
/>