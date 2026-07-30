<template>
  <article class="group relative bg-white rounded-2xl shadow-card overflow-hidden transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1">
    <div :class="['h-1.5 w-full bg-gradient-to-r', gradient]" />
    <div class="p-8 md:p-10">
      <h3 class="text-2xl font-bold font-[family-name:var(--font-display)] text-glacier-900 mb-3">
        {{ $t(`projects.${name}.name`) }}
      </h3>
      <p class="text-slate-600 mb-5 leading-relaxed">
        {{ $t(`projects.${name}.description`) }}
      </p>
      <p class="text-xs text-slate-400 font-mono tracking-wide mb-6 uppercase">
        {{ $t(`projects.${name}.tags`) }}
      </p>
      <a
        :href="url"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center gap-2 text-glacier-600 hover:text-glacier-800 font-medium transition-all group-hover:gap-3"
      >
        {{ $t('projects.visit') }}
        <FontAwesomeIcon :icon="['fal', 'arrow-up-right-from-square']" class="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </a>
    </div>
  </article>
</template>

<script setup lang="ts">
defineProps<{
  name: string
  url: string
  gradient: string
}>()
</script>
