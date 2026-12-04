<template>
  <section id="projects" class="px-6 py-24 md:py-32">
    <div class="mx-auto max-w-6xl">
      <div class="mb-14 grid gap-4 md:grid-cols-12">
        <h2 class="font-[family-name:var(--font-display)] text-5xl font-bold tracking-tight text-rock md:col-span-5 md:text-6xl">
          {{ $t('projects.title') }}
        </h2>
        <p class="max-w-xl self-end text-lg leading-relaxed text-granite md:col-span-7">
          {{ $t('projects.intro') }}
        </p>
      </div>

      <ul class="border-b border-line">
        <ProjectCard
          v-for="project in projects"
          :key="project.name"
          :name="project.name"
          :url="project.url"
        />
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
const projects = [
  { name: 'assetlink', url: 'https://assetlink.app' },
  { name: 'sharedplates', url: 'https://sharedplates.at' },
  { name: 'letryvo', url: 'https://letryvo.com' },
  { name: 'budget', url: 'https://budget.grantig.at' },
]
</script>
