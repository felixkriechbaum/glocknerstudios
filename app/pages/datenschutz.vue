<template>
  <div class="min-h-screen bg-white">
    <NavBar />
    <main class="max-w-3xl mx-auto px-6 py-24">
      <h1 class="text-3xl font-bold font-[family-name:var(--font-display)] text-glacier-900 mb-8">
        {{ $t('privacy.title') }}
      </h1>

      <div class="space-y-8 text-slate-700 leading-relaxed">
        <p>{{ $t('privacy.intro') }}</p>

        <section>
          <h2 class="text-xl font-semibold text-glacier-900 mb-2">{{ $t('privacy.responsible_title') }}</h2>
          <p>{{ $t('privacy.responsible_text') }}</p>
          <p class="mt-1">
            <a href="mailto:support@glocknerstudios.at" class="text-glacier-600 hover:text-glacier-800 underline">
              support@glocknerstudios.at
            </a>
          </p>
        </section>

        <section>
          <h2 class="text-xl font-semibold text-glacier-900 mb-2">{{ $t('privacy.hosting_title') }}</h2>
          <p>{{ $t('privacy.hosting_text') }}</p>
        </section>

        <section>
          <h2 class="text-xl font-semibold text-glacier-900 mb-2">{{ $t('privacy.cookies_title') }}</h2>
          <p>{{ $t('privacy.cookies_text') }}</p>
        </section>

        <section>
          <h2 class="text-xl font-semibold text-glacier-900 mb-2">{{ $t('privacy.no_tracking_title') }}</h2>
          <p>{{ $t('privacy.no_tracking_text') }}</p>
        </section>

        <section>
          <h2 class="text-xl font-semibold text-glacier-900 mb-2">{{ $t('privacy.fonts_title') }}</h2>
          <p>{{ $t('privacy.fonts_text') }}</p>
        </section>

        <section>
          <h2 class="text-xl font-semibold text-glacier-900 mb-2">{{ $t('privacy.rights_title') }}</h2>
          <p>{{ $t('privacy.rights_text') }}</p>
          <p class="mt-1">
            <a href="mailto:support@glocknerstudios.at" class="text-glacier-600 hover:text-glacier-800 underline">
              support@glocknerstudios.at
            </a>
          </p>
        </section>

        <section>
          <h2 class="text-xl font-semibold text-glacier-900 mb-2">{{ $t('privacy.authority_title') }}</h2>
          <p>{{ $t('privacy.authority_text') }}</p>
        </section>

        <NuxtLink
          to="/"
          class="inline-flex items-center gap-2 mt-4 text-glacier-600 hover:text-glacier-800 font-medium"
        >
          &larr; {{ $t('privacy.back') }}
        </NuxtLink>
      </div>
    </main>
    <FooterSection />
  </div>
</template>
