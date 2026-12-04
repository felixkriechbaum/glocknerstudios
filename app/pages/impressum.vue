<template>
  <div class="flex min-h-screen flex-col bg-snow">
    <NavBar />
    <main class="w-full flex-1 max-w-3xl mx-auto px-6 pt-36 pb-24">
      <h1 class="font-[family-name:var(--font-display)] text-5xl font-bold tracking-tight text-rock mb-10">
        {{ $t('imprint.title') }}
      </h1>

      <section class="space-y-4 text-rock/85 text-lg">
        <p class="text-sm text-granite">{{ $t('imprint.info_obligation') }}</p>

        <div class="space-y-1">
          <p class="font-semibold">{{ $t('imprint.owner') }}</p>
          <p>{{ $t('imprint.trade_name') }}</p>
          <p>{{ $t('imprint.address') }}</p>
          <p>{{ $t('imprint.country') }}</p>
          <p>
            {{ $t('imprint.email') }}:
            <a href="mailto:support@glocknerstudios.at" class="text-rock underline decoration-trail decoration-2 underline-offset-4 hover:text-trail">
              support@glocknerstudios.at
            </a>
          </p>
        </div>

        <div class="mt-8">
          <h2 class="font-[family-name:var(--font-display)] text-2xl font-semibold text-rock mb-2">{{ $t('imprint.disclaimer_title') }}</h2>
          <p>{{ $t('imprint.disclaimer_text') }}</p>
        </div>

        <NuxtLink
          :to="localePath('/')"
          class="inline-flex items-center gap-2 mt-8 font-semibold text-rock hover:text-trail"
        >
          &larr; {{ $t('imprint.back') }}
        </NuxtLink>
      </section>
    </main>
    <FooterSection />
  </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()
</script>
