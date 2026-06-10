<template>
  <section class="relative bg-[#f6d7a6] px-5 py-24 text-[#532814] md:px-10">
    <div class="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
      <article v-for="stat in stats" :key="stat.label" class="reveal soft-card rounded-[2.5rem] bg-white/55 p-8 backdrop-blur">
        <p class="display-font text-5xl">{{ stat.value }}</p>
        <p class="mt-3 text-sm font-black uppercase tracking-[0.22em] text-orange-700">{{ stat.label }}</p>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{
  stats: Array<{ value: string, label: string }>
}>()
</script>
