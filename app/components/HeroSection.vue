<template>
  <section class="relative pt-36 pb-28 px-6 overflow-hidden">
    <div class="absolute inset-0 bg-gradient-to-b from-glacier-50/80 via-white to-transparent -z-10" />
    <div class="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-glacier-200/30 rounded-full blur-3xl -z-10" />
    <div class="absolute top-40 right-1/4 w-[300px] h-[300px] bg-amber-400/10 rounded-full blur-3xl -z-10" />

    <div class="absolute bottom-0 left-0 right-0 h-40 -z-10">
      <svg viewBox="0 0 1440 140" class="w-full h-full" preserveAspectRatio="none">
        <defs>
          <linearGradient id="mountain-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#e0eff7" stop-opacity="0.6" />
            <stop offset="100%" stop-color="#e0eff7" stop-opacity="0.2" />
          </linearGradient>
        </defs>
        <path
          fill="url(#mountain-grad)"
          d="M0,70 Q180,20 360,60 Q540,100 720,40 Q900,0 1080,50 Q1260,90 1440,55 L1440,140 L0,140 Z"
        />
      </svg>
    </div>

    <div class="max-w-4xl mx-auto text-center">
      <div class="inline-flex items-center gap-2 px-4 py-1.5 mb-8 text-sm font-medium text-glacier-700 bg-white/80 backdrop-blur-sm border border-glacier-100 rounded-full shadow-sm">
        <FontAwesomeIcon :icon="['fal', 'mountain']" class="w-4 h-4" />
        <span>{{ $t('hero.subtitle') }}</span>
      </div>

      <h1 class="text-5xl md:text-7xl font-bold font-[family-name:var(--font-display)] text-glacier-900 mb-6 tracking-tight">
        {{ $t('hero.title') }}
      </h1>

      <p class="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed">
        {{ $t('hero.description') }}
      </p>
    </div>
  </section>
</template>
