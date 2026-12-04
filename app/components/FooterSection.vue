<template>
  <footer class="bg-rock px-6 py-12 text-snow/70">
    <div class="mx-auto flex max-w-6xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
      <div class="flex items-center gap-2.5 font-[family-name:var(--font-display)] text-lg font-bold text-snow">
        <TrailMarker />
        Glocknerstudios
      </div>

      <div class="flex flex-wrap items-center gap-x-6 gap-y-3 text-[15px]">
        <a href="https://github.com/felixkriechbaum" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 transition-colors hover:text-snow">
          <FontAwesomeIcon :icon="['fab', 'github']" class="h-4 w-4" />
          GitHub
        </a>
        <a href="mailto:support@glocknerstudios.at" class="inline-flex items-center gap-2 transition-colors hover:text-snow">
          <FontAwesomeIcon :icon="['fal', 'envelope']" class="h-4 w-4" />
          {{ $t('footer.email') }}
        </a>
        <NuxtLink :to="localePath('/datenschutz')" class="transition-colors hover:text-snow">
          {{ $t('footer.privacy') }}
        </NuxtLink>
        <NuxtLink :to="localePath('/impressum')" class="transition-colors hover:text-snow">
          {{ $t('footer.imprint') }}
        </NuxtLink>
        <span class="text-snow/45">{{ $t('footer.copyright', { year: new Date().getFullYear() }) }}</span>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const localePath = useLocalePath()
</script>
