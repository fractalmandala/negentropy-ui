<script lang="ts">
  import {
    Dialog,
    DialogBackdrop,
    DialogContent,
    DialogTitle,
    DialogDescription,
    DialogClose,
  } from "#lib/components/dialog"
  import { Button } from "#lib/components/button"

  let open = $state(false)
</script>

<Button tone="outline" onclick={() => (open = true)}>Open from outside</Button>
<Dialog bind:open>
  <DialogBackdrop />
  <DialogContent>
    <DialogTitle>Controlled</DialogTitle>
    <DialogDescription>Open state lives in the parent.</DialogDescription>
    <div class="flex justify-end"><DialogClose>Close</DialogClose></div>
  </DialogContent>
</Dialog>
