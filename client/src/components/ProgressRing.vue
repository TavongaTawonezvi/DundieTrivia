<template>
  <div class="relative inline-flex shrink-0 items-center justify-center" :style="{ width: `${size}px`, height: `${size}px` }">
    <svg :width="size" :height="size" class="-rotate-90" aria-hidden="true">
      <circle :cx="center" :cy="center" :r="radius" fill="none" :stroke-width="stroke" class="stroke-current" :class="trackClass" />
      <circle
        :cx="center"
        :cy="center"
        :r="radius"
        fill="none"
        :stroke-width="stroke"
        stroke-linecap="round"
        class="stroke-current transition-[stroke-dashoffset] duration-300 ease-linear"
        :class="colorClass"
        :stroke-dasharray="circumference"
        :stroke-dashoffset="circumference * (1 - clampedValue)"
      />
    </svg>
    <div class="absolute inset-0 flex items-center justify-center">
      <slot />
    </div>
  </div>
</template>

<script>
// A circular progress indicator: the ring's visible arc is `value` (0–1) of the full circle.
// Used for the round timer and the final score.
export default {
  name: 'ProgressRing',
  props: {
    value: { type: Number, required: true },
    size: { type: Number, default: 48 },
    stroke: { type: Number, default: 4 },
    colorClass: { type: String, default: 'text-ink' },
    trackClass: { type: String, default: 'text-rule' },
  },
  computed: {
    center() {
      return this.size / 2
    },
    radius() {
      return (this.size - this.stroke) / 2
    },
    circumference() {
      return 2 * Math.PI * this.radius
    },
    clampedValue() {
      return Math.min(1, Math.max(0, this.value))
    },
  },
}
</script>
