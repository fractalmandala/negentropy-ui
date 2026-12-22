<script lang="ts">
  import {
    Popover,
    PopoverTrigger,
    PopoverContent,
    PopoverArrow,
    PopoverTitle,
    PopoverDescription,
  } from "#lib/components/popover"
  import { Info } from "@lucide/svelte"
</script>

<Popover>
  <PopoverTrigger tone="outline" aria-label="About this metric" size="icon">
    <Info aria-hidden="true" />
  </PopoverTrigger>
  <PopoverContent side="top" sideOffset={10} class="w-60">
    <PopoverArrow />
    <div class="flex flex-col gap-1">
      <PopoverTitle>Weekly active users</PopoverTitle>
      <PopoverDescription>Counted once per person, Monday to Sunday.</PopoverDescription>
    </div>
  </PopoverContent>
</Popover>
