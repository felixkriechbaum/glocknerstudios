<template>
  <div class="min-h-screen bg-white">
    <NavBar />
    <main class="max-w-3xl mx-auto px-6 py-24">
      <h1 class="text-3xl font-bold font-[family-name:var(--font-display)] text-glacier-900 mb-8">
        {{ $t('imprint.title') }}
      </h1>

      <section class="space-y-4 text-slate-700">
        <p class="text-sm text-slate-500">{{ $t('imprint.info_obligation') }}</p>

        <div class="space-y-1">
          <p class="font-semibold">{{ $t('imprint.owner') }}</p>
          <p>{{ $t('imprint.trade_name') }}</p>
          <p>{{ $t('imprint.address') }}</p>
          <p>{{ $t('imprint.country') }}</p>
          <p>
            {{ $t('imprint.email') }}:
            <a href="mailto:support@glocknerstudios.at" class="text-glacier-600 hover:text-glacier-800 underline">
              support@glocknerstudios.at
            </a>
          </p>
        </div>

        <div class="mt-8">
          <h2 class="text-xl font-semibold text-glacier-900 mb-2">{{ $t('imprint.disclaimer_title') }}</h2>
          <p>{{ $t('imprint.disclaimer_text') }}</p>
        </div>

        <NuxtLink
          to="/"
          class="inline-flex items-center gap-2 mt-8 text-glacier-600 hover:text-glacier-800 font-medium"
        >
          &larr; {{ $t('imprint.back') }}
        </NuxtLink>
      </section>
    </main>
    <FooterSection />
  </div>
</template>
