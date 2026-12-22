<script lang="ts">
  import { TimeInput, createTimeInputController } from "#lib/components/time-input"
  import { Field, FieldLabel } from "#lib/components/field"
  import { Button } from "#lib/components/button"

  const opens = createTimeInputController()
</script>

<div class="flex w-full max-w-xs flex-col gap-3">
  <div class="flex flex-wrap gap-2">
    <Button size="sm" tone="outline" onclick={() => opens.setValue("08:00")}>Open at 8</Button>
    <Button size="sm" tone="outline" onclick={() => opens.focus("minute")}>Edit Minutes</Button>
    <Button size="sm" tone="outline" onclick={() => opens.clear()}>Clear</Button>
  </div>
  <Field>
    <FieldLabel>Opening hour</FieldLabel>
    <TimeInput controller={opens} hourCycle={24} />
  </Field>
</div>
