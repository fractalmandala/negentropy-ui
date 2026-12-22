<script lang="ts">
  import { TimeInput } from "#lib/components/time-input"
  import { Field, FieldLabel } from "#lib/components/field"
</script>

<div class="w-full max-w-xs">
  <Field>
    <FieldLabel>Meeting time</FieldLabel>
    <TimeInput defaultValue="09:30" />
  </Field>
</div>
