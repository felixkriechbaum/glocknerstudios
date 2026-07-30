<template>
  <section id="projects" class="py-24 px-6">
    <div class="max-w-6xl mx-auto">
      <h2 class="text-3xl font-bold font-[family-name:var(--font-display)] text-glacier-900 mb-4 text-center">
        {{ $t('projects.title') }}
      </h2>
      <div class="w-12 h-1 bg-gradient-to-r from-glacier-400 to-glacier-200 rounded-full mx-auto mb-14" />

      <div class="grid md:grid-cols-2 gap-8">
        <ProjectCard
          name="assetlink"
          url="https://assetlink.app"
          gradient="from-glacier-800 to-glacier-500"
        />
        <ProjectCard
          name="sharedplates"
          url="https://sharedplates.at"
          gradient="from-amber-500 to-amber-400"
        />
      </div>
    </div>
  </section>
</template>
