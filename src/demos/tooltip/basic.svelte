<script lang="ts">
  import {
    Tooltip,
    TooltipTrigger,
    TooltipContent,
    TooltipArrow,
  } from "#lib/components/tooltip"
  import { Bookmark } from "@lucide/svelte"
</script>

<Tooltip>
  <TooltipTrigger tone="ghost" size="icon" aria-label="Bookmark">
    <Bookmark aria-hidden="true" />
  </TooltipTrigger>
  <TooltipContent side="top">
    <TooltipArrow />
    Bookmark
  </TooltipContent>
</Tooltip>
