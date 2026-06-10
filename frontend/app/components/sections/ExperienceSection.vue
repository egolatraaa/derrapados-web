<template>
  <section id="experiencia" class="relative overflow-hidden bg-[#214f38] px-5 py-28 md:px-10">
    <div class="absolute -right-32 top-12 size-80 rounded-full bg-orange-400/25 blur-3xl" />
    <div class="mx-auto grid max-w-7xl gap-12 md:grid-cols-[0.9fr_1.1fr] md:items-center">
      <div class="reveal">
        <p class="text-sm font-black uppercase tracking-[0.28em] text-orange-200">Experiencia completa</p>
        <h2 class="display-font mt-4 text-5xl md:text-7xl">No es solo correr.</h2>
        <p class="mt-6 text-xl leading-relaxed text-green-50/80">
          Es llegar por la ruta, cruzar tierra, mirar el atardecer y llevarte un boleto que parece recuerdo de aventura.
        </p>
      </div>
      <div class="grid gap-4 sm:grid-cols-2">
        <div v-for="item in includes" :key="item" class="reveal rounded-[2rem] border border-white/15 bg-white/10 p-6 backdrop-blur">
          <span class="text-3xl">✦</span>
          <p class="mt-4 text-xl font-black">{{ item }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{
  includes: string[]
}>()
</script>
