<template>
  <section id="about" class="border-t border-line bg-white px-6 py-24 md:py-32">
    <div class="mx-auto grid max-w-6xl gap-12 md:grid-cols-12 md:gap-8">
      <h2 class="font-[family-name:var(--font-display)] text-5xl font-bold tracking-tight text-rock md:col-span-5 md:text-6xl">
        {{ $t('about.title') }}
      </h2>

      <div class="md:col-span-7">
        <p class="max-w-[38rem] text-2xl leading-snug text-rock">
          {{ $t('about.intro') }}
        </p>
        <p class="mt-6 max-w-[38rem] text-lg leading-relaxed text-rock/80">
          {{ $t('about.background') }}
        </p>
        <p class="mt-4 max-w-[38rem] text-lg leading-relaxed text-rock/80">
          {{ $t('about.hobbies') }}
        </p>

        <dl class="mt-12 grid gap-8 border-t border-line pt-8 sm:grid-cols-2">
          <div>
            <dt class="font-[family-name:var(--font-display)] text-lg font-semibold text-rock">
              {{ $t('about.stack_title') }}
            </dt>
            <dd class="mt-2 leading-relaxed text-granite">
              {{ $t('about.stack') }}
            </dd>
          </div>
          <div>
            <dt class="font-[family-name:var(--font-display)] text-lg font-semibold text-rock">
              {{ $t('about.location_title') }}
            </dt>
            <dd class="mt-2 leading-relaxed text-granite">
              {{ $t('about.location') }}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  </section>
</template>
