<template>
  <li class="group relative grid gap-4 border-t border-line py-10 md:grid-cols-12 md:gap-8 md:py-12">
    <div class="md:col-span-5">
      <h3 class="flex items-center gap-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-rock md:text-4xl">
        <TrailMarker />
        <a
          :href="url"
          target="_blank"
          rel="noopener noreferrer"
          class="transition-colors after:absolute after:inset-0 group-hover:text-trail"
        >
          {{ $t(`projects.${name}.name`) }}
        </a>
      </h3>
      <p class="mt-2 pl-6 text-granite">
        {{ host }}
        <FontAwesomeIcon
          :icon="['fal', 'arrow-up-right-from-square']"
          class="ml-1 h-3.5 w-3.5 align-[-1px] opacity-0 transition-opacity group-hover:opacity-100"
        />
      </p>
    </div>

    <div class="pl-6 md:col-span-7 md:pl-0">
      <p class="max-w-[38rem] text-lg leading-relaxed text-rock/85">
        {{ $t(`projects.${name}.description`) }}
      </p>
      <p class="mt-4 text-[15px] text-granite">
        {{ $t(`projects.${name}.tags`) }}
      </p>
    </div>
  </li>
</template>

<script setup lang="ts">
const props = defineProps<{
  name: string
  url: string
}>()

const host = computed(() => new URL(props.url).host)
</script>
