<template>
  <footer class="py-12 px-6 mt-8">
    <div class="max-w-6xl mx-auto border-t border-slate-100 pt-10 flex flex-col md:flex-row items-center justify-between gap-6">
      <div class="flex items-center gap-5">
        <a
          href="https://github.com/felixkriechbaum"
          target="_blank"
          rel="noopener noreferrer"
          class="text-slate-300 hover:text-glacier-600 transition-colors"
          aria-label="GitHub"
        >
          <FontAwesomeIcon :icon="['fab', 'github']" class="w-5 h-5" />
        </a>
        <a
          href="mailto:support@glocknerstudios.at"
          class="text-slate-300 hover:text-glacier-600 transition-colors"
          aria-label="Email"
        >
          <FontAwesomeIcon :icon="['fal', 'envelope']" class="w-5 h-5" />
        </a>
      </div>

      <div class="flex items-center gap-5 text-sm text-slate-400">
        <NuxtLink to="/datenschutz" class="hover:text-glacier-700 transition-colors">
          {{ $t('footer.privacy') }}
        </NuxtLink>
        <NuxtLink to="/impressum" class="hover:text-glacier-700 transition-colors">
          {{ $t('footer.imprint') }}
        </NuxtLink>
        <span class="text-slate-300">{{ $t('footer.copyright', { year: new Date().getFullYear() }) }}</span>
      </div>
    </div>
  </footer>
</template>
