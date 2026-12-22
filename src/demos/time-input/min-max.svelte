<script lang="ts">
  import { TimeInput } from "#lib/components/time-input"
  import { Field, FieldLabel, FieldDescription, FieldError } from "#lib/components/field"
</script>

<div class="w-full max-w-xs">
  <Field>
    <FieldLabel>Delivery slot</FieldLabel>
    <TimeInput min="09:00" max="17:30" defaultValue="12:00" hourCycle={24} />
    <FieldDescription>Between 09:00 and 17:30. Step the hour to 18 to see it turn invalid.</FieldDescription>
    <FieldError />
  </Field>
</div>
