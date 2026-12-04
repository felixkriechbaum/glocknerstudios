<template>
  <nav class="fixed inset-x-0 top-0 z-50 border-b border-line bg-snow/95 backdrop-blur-sm">
    <div class="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
      <NuxtLink :to="localePath('/')" class="flex items-center gap-2.5 font-[family-name:var(--font-display)] text-xl font-bold tracking-tight text-rock">
        <TrailMarker />
        Glocknerstudios
      </NuxtLink>

      <div class="flex items-center gap-1 text-[15px] font-medium sm:gap-3">
        <NuxtLink :to="localePath('/') + '#projects'" class="hidden rounded px-2 py-1 text-granite transition-colors hover:text-rock sm:inline">
          {{ $t('nav.projects') }}
        </NuxtLink>
        <NuxtLink :to="localePath('/') + '#about'" class="hidden rounded px-2 py-1 text-granite transition-colors hover:text-rock sm:inline">
          {{ $t('nav.about') }}
        </NuxtLink>
        <button
          type="button"
          class="ml-1 rounded border border-line px-2.5 py-1 text-sm text-granite transition-colors hover:border-granite hover:text-rock"
          :aria-label="locale === 'de' ? 'Switch to English' : 'Auf Deutsch wechseln'"
          @click="toggleLocale"
        >
          {{ locale === 'de' ? 'EN' : 'DE' }}
        </button>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
const { locale, setLocale } = useI18n()
const localePath = useLocalePath()

function toggleLocale() {
  setLocale(locale.value === 'de' ? 'en' : 'de')
}
</script>
