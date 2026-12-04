<template>
  <div class="flex min-h-screen flex-col bg-snow">
    <NavBar />
    <main class="w-full flex-1 max-w-3xl mx-auto px-6 pt-36 pb-24">
      <h1 class="font-[family-name:var(--font-display)] text-5xl font-bold tracking-tight text-rock mb-10">
        {{ $t('privacy.title') }}
      </h1>

      <div class="space-y-8 text-rock/85 text-lg leading-relaxed">
        <p>{{ $t('privacy.intro') }}</p>

        <section>
          <h2 class="font-[family-name:var(--font-display)] text-2xl font-semibold text-rock mb-2">{{ $t('privacy.responsible_title') }}</h2>
          <p>{{ $t('privacy.responsible_text') }}</p>
          <p class="mt-1">
            <a href="mailto:support@glocknerstudios.at" class="text-rock underline decoration-trail decoration-2 underline-offset-4 hover:text-trail">
              support@glocknerstudios.at
            </a>
          </p>
        </section>

        <section>
          <h2 class="font-[family-name:var(--font-display)] text-2xl font-semibold text-rock mb-2">{{ $t('privacy.hosting_title') }}</h2>
          <p>{{ $t('privacy.hosting_text') }}</p>
        </section>

        <section>
          <h2 class="font-[family-name:var(--font-display)] text-2xl font-semibold text-rock mb-2">{{ $t('privacy.cookies_title') }}</h2>
          <p>{{ $t('privacy.cookies_text') }}</p>
        </section>

        <section>
          <h2 class="font-[family-name:var(--font-display)] text-2xl font-semibold text-rock mb-2">{{ $t('privacy.no_tracking_title') }}</h2>
          <p>{{ $t('privacy.no_tracking_text') }}</p>
        </section>

        <section>
          <h2 class="font-[family-name:var(--font-display)] text-2xl font-semibold text-rock mb-2">{{ $t('privacy.fonts_title') }}</h2>
          <p>{{ $t('privacy.fonts_text') }}</p>
        </section>

        <section>
          <h2 class="font-[family-name:var(--font-display)] text-2xl font-semibold text-rock mb-2">{{ $t('privacy.rights_title') }}</h2>
          <p>{{ $t('privacy.rights_text') }}</p>
          <p class="mt-1">
            <a href="mailto:support@glocknerstudios.at" class="text-rock underline decoration-trail decoration-2 underline-offset-4 hover:text-trail">
              support@glocknerstudios.at
            </a>
          </p>
        </section>

        <section>
          <h2 class="font-[family-name:var(--font-display)] text-2xl font-semibold text-rock mb-2">{{ $t('privacy.authority_title') }}</h2>
          <p>{{ $t('privacy.authority_text') }}</p>
        </section>

        <NuxtLink
          :to="localePath('/')"
          class="inline-flex items-center gap-2 mt-4 font-semibold text-rock hover:text-trail"
        >
          &larr; {{ $t('privacy.back') }}
        </NuxtLink>
      </div>
    </main>
    <FooterSection />
  </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()
</script>
