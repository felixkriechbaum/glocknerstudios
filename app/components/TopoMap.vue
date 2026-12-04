<template>
  <svg
    viewBox="0 0 800 640"
    class="topo h-full w-full"
    preserveAspectRatio="xMidYMid slice"
    role="img"
    :aria-label="label"
  >
    <path
      v-for="(c, i) in contours"
      :key="i"
      :d="c.d"
      pathLength="1"
      fill="none"
      :stroke-width="c.index ? 1.6 : 0.8"
      :class="c.index ? 'stroke-granite/55' : 'stroke-granite/30'"
      :style="{ '--i': i }"
    />

    <!-- Summit -->
    <g class="summit" :transform="`translate(${PEAK.x} ${PEAK.y})`">
      <path d="M0,-9 L8,5 L-8,5 Z" class="fill-trail" />
      <text x="14" y="0" class="max-md:hidden fill-rock font-[family-name:var(--font-display)] text-[15px] font-semibold">Großglockner</text>
      <text x="14" y="17" class="max-md:hidden fill-granite text-[13px] tabular-nums">3798 m</text>
    </g>
  </svg>
</template>

<script setup lang="ts">
defineProps<{ label: string }>()

const PEAK = { x: 470, y: 250 }
const LEVELS = 26
const STEPS = 120

type Point = [number, number]

// Closed Catmull-Rom spline through the points, written as cubic Béziers.
function smoothPath(pts: Point[]): string {
  const n = pts.length
  const at = (i: number) => pts[(i + n) % n]!
  let d = `M${at(0)[0].toFixed(1)},${at(0)[1].toFixed(1)}`
  for (let i = 0; i < n; i++) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)]
    const c1: Point = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2: Point = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += `C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`
  }
  return d + 'Z'
}

// Deterministic contour lines around one summit: each level is a ring whose radius
// wobbles with a few low-frequency waves, drifting a little from level to level so
// the terrain reads as ridges and valleys rather than circles.
const contours = Array.from({ length: LEVELS }, (_, k) => {
  const r = 14 + k * 17 + k * k * 0.35
  const pts: Point[] = []
  for (let s = 0; s < STEPS; s++) {
    const t = (s / STEPS) * Math.PI * 2
    const wobble = 1
      + 0.22 * Math.sin(2 * t + 0.7 + k * 0.045)
      + 0.11 * Math.sin(3 * t + 2.1 - k * 0.06)
      + 0.06 * Math.sin(5 * t + k * 0.21)
      + 0.025 * Math.sin(9 * t + k * 0.5)
    const rr = r * wobble
    // stretched along the ridge running north-west to south-east
    pts.push([PEAK.x + Math.cos(t) * rr * 1.35, PEAK.y + Math.sin(t) * rr * 0.95 + Math.cos(t) * rr * 0.18])
  }
  return { d: smoothPath(pts), index: k % 5 === 4 }
})
</script>

<style scoped>
.topo path[pathLength] {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  animation: draw 1.6s cubic-bezier(0.3, 0.6, 0.2, 1) forwards;
  animation-delay: calc(var(--i) * 45ms);
}

.summit {
  opacity: 0;
  animation: appear 0.6s ease-out 0.3s forwards;
}

@keyframes draw {
  to { stroke-dashoffset: 0; }
}

@keyframes appear {
  to { opacity: 1; }
}

@media (prefers-reduced-motion: reduce) {
  .topo path[pathLength],
  .summit {
    animation: none;
    stroke-dashoffset: 0;
    opacity: 1;
  }
}
</style>
