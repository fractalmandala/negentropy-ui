<script lang="ts">
  import { Button } from "#lib/components/button"

  let presses = $state(0)
</script>

<Button onclick={() => presses++}>Pressed {presses} times</Button>
