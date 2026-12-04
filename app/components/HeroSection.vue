<template>
  <header class="relative overflow-hidden border-b border-line pt-16">
    <div class="pointer-events-none absolute inset-x-0 top-16 h-72 md:inset-y-0 md:left-[30%] md:right-0 md:h-auto">
      <TopoMap :label="$t('hero.map_label')" />
    </div>
    <!-- keeps the text column readable where contour lines run underneath -->
    <div class="hero-veil pointer-events-none absolute inset-0" />

    <div class="relative mx-auto flex max-w-6xl flex-col justify-end px-6 pb-16 pt-[17rem] md:pt-24 md:min-h-[min(86vh,760px)] md:pb-24">
      <p class="mb-5 text-lg font-medium text-granite">
        {{ $t('hero.subtitle') }}
      </p>

      <h1 class="font-[family-name:var(--font-display)] text-[clamp(3.25rem,11vw,8.5rem)] font-bold leading-[0.88] tracking-[-0.02em] text-rock">
        Glockner<br>studios
      </h1>

      <p class="mt-8 max-w-[34rem] text-xl leading-relaxed text-rock/80">
        {{ $t('hero.description') }}
      </p>

      <div class="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
        <a
          href="#projects"
          class="rounded bg-rock px-5 py-3 font-semibold text-snow transition-colors hover:bg-trail"
        >
          {{ $t('hero.cta_projects') }}
        </a>
        <a
          href="mailto:support@glocknerstudios.at"
          class="font-semibold text-rock underline decoration-trail decoration-2 underline-offset-[6px] transition-colors hover:text-trail"
        >
          support@glocknerstudios.at
        </a>
      </div>
    </div>
  </header>
</template>

<style scoped>
/* Fades the contour lines out behind the text column */
.hero-veil {
  background: linear-gradient(0deg, var(--color-snow) 55%, transparent 80%);
}

@media (min-width: 768px) {
  .hero-veil {
    background: linear-gradient(90deg, var(--color-snow) 30%, color-mix(in srgb, var(--color-snow) 70%, transparent) 45%, transparent 65%);
  }
}
</style>
