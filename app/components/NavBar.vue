<template>
  <nav class="fixed top-0 inset-x-0 z-50 bg-white/70 backdrop-blur-xl shadow-nav border-b border-white/50">
    <div class="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
      <NuxtLink to="/" class="font-[family-name:var(--font-display)] font-bold text-xl text-glacier-900">
        Glocknerstudios
      </NuxtLink>

      <div class="flex items-center gap-6">
        <a href="#projects" class="text-sm font-medium text-slate-600 hover:text-glacier-700 transition-colors">
          {{ $t('nav.projects') }}
        </a>
        <a href="#about" class="text-sm font-medium text-slate-600 hover:text-glacier-700 transition-colors">
          {{ $t('nav.about') }}
        </a>
        <button
          @click="toggleLocale"
          class="text-sm font-medium text-slate-500 hover:text-glacier-700 transition-all bg-slate-50 hover:bg-glacier-50 border border-slate-200 hover:border-glacier-200 rounded-lg px-2.5 py-1"
        >
          {{ locale === 'de' ? 'EN' : 'DE' }}
        </button>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
const { locale, setLocale } = useI18n()

function toggleLocale() {
  setLocale(locale.value === 'de' ? 'en' : 'de')
}
</script>
