<script lang="ts">
  import { Pin } from "@lucide/svelte"
  import { Toggle, ToggleIcon } from "#lib/components/toggle"
</script>

<Toggle defaultPressed>
  <ToggleIcon><Pin /></ToggleIcon>
  Pin
</Toggle>
