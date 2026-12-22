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

<div class="box gap-md wfull measure-sm">
  <div class="row wrap ycenter gap-md">
    <Button>Primary</Button>
    <Button tone="outline">Outline</Button>
    <Button tone="danger">Delete</Button>
  </div>
  <label class="row ycenter gap-md text-sm text-primary">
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
