<script lang="ts">
  import {
    SegmentedControl,
    SegmentedControlItem,
    SegmentedControlIndicator,
  } from "#lib/components/segmented-control"
</script>

<div class="flex flex-col items-center gap-3">
  <SegmentedControl aria-label="Density" size="sm" defaultValue="comfortable">
    <SegmentedControlIndicator />
    <SegmentedControlItem value="compact">Compact</SegmentedControlItem>
    <SegmentedControlItem value="comfortable">Comfortable</SegmentedControlItem>
  </SegmentedControl>
  <SegmentedControl aria-label="Density" size="md" defaultValue="comfortable">
    <SegmentedControlIndicator />
    <SegmentedControlItem value="compact">Compact</SegmentedControlItem>
    <SegmentedControlItem value="comfortable">Comfortable</SegmentedControlItem>
  </SegmentedControl>
  <SegmentedControl aria-label="Density" size="lg" defaultValue="comfortable">
    <SegmentedControlIndicator />
    <SegmentedControlItem value="compact">Compact</SegmentedControlItem>
    <SegmentedControlItem value="comfortable">Comfortable</SegmentedControlItem>
  </SegmentedControl>
</div>
