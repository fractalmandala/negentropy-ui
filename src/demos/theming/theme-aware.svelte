<script lang="ts">
  import { Button } from "#lib/components/button"
  import { Switch } from "#lib/components/switch"
  import {
    Progress,
    ProgressLabel,
    ProgressValue,
    ProgressTrack,
    ProgressIndicator,
  } from "#lib/components/progress"

  let enabled = $state(true)
</script>

<div class="flex w-full max-w-sm flex-col gap-4">
  <div class="flex flex-wrap items-center gap-3">
    <Button>Primary</Button>
    <Button tone="outline">Outline</Button>
    <Button tone="danger">Delete</Button>
  </div>
  <label class="flex items-center gap-3 text-sm text-fg">
    <Switch bind:checked={enabled} />
    Enabled {enabled ? "yes" : "no"}
  </label>
  <Progress value={64}>
    <ProgressLabel>Upload progress</ProgressLabel>
    <ProgressValue />
    <ProgressTrack>
      <ProgressIndicator />
    </ProgressTrack>
  </Progress>
</div>
