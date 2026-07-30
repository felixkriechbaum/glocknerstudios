<template>
  <section id="about" class="py-24 px-6">
    <div class="max-w-4xl mx-auto">
      <h2 class="text-3xl font-bold font-[family-name:var(--font-display)] text-glacier-900 mb-4 text-center">
        {{ $t('about.title') }}
      </h2>
      <div class="w-12 h-1 bg-gradient-to-r from-glacier-400 to-glacier-200 rounded-full mx-auto mb-12" />

      <div class="relative bg-white rounded-2xl p-8 md:p-12 shadow-card">
        <div class="absolute inset-0 rounded-2xl bg-gradient-to-br from-glacier-50/50 to-transparent pointer-events-none" />
        <div class="relative">
          <p class="text-lg text-slate-700 mb-4 leading-relaxed">
            {{ $t('about.intro') }}
          </p>
          <p class="text-slate-600 mb-4 leading-relaxed">
            {{ $t('about.background') }}
          </p>
          <p class="text-slate-600 mb-8 leading-relaxed">
            {{ $t('about.hobbies') }}
          </p>

          <div class="border-t border-slate-100 pt-6">
            <h3 class="text-xs font-semibold text-glacier-700 uppercase tracking-widest mb-3">
              {{ $t('about.stack_title') }}
            </h3>
            <p class="text-slate-600 font-mono text-sm">
              {{ $t('about.stack') }}
            </p>
          </div>

          <div class="mt-5 flex items-center gap-2 text-sm text-slate-400">
            <FontAwesomeIcon :icon="['fal', 'globe']" class="w-4 h-4" />
            <span>{{ $t('about.location') }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
