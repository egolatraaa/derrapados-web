<template>
  <section class="bg-[#f6d7a6] px-5 py-24 text-[#532814] md:px-10">
    <div class="mx-auto max-w-7xl">
      <div class="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <h2 class="display-font text-5xl md:text-7xl">Carreras anteriores</h2>
        <p class="max-w-xl text-lg leading-relaxed text-[#7c3f23]">
          Mira algunas carreras que ya vivimos con la comunidad.
        </p>
      </div>

      <div class="grid gap-6 md:grid-cols-2">
        <article v-for="race in races" :key="race.slug" class="reveal group">
          <div class="relative aspect-[16/9] overflow-hidden rounded-[2rem] bg-[#7c3f23] md:rounded-[2.5rem]">
            <img :src="race.bannerImage" :alt="`Banner de ${race.title}`" class="h-full w-full object-cover transition duration-500 group-hover:scale-105">
          </div>
          <div class="mt-5 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <h3 class="text-2xl font-black tracking-tight">{{ race.title }}</h3>
              <p class="mt-1 font-semibold text-[#7c3f23]">{{ race.location }} · {{ race.date }}</p>
            </div>
            <a :href="`/carreras/${race.slug}`" class="text-sm font-black uppercase tracking-[0.18em] text-[#214f38]">
              Ver recuerdos
            </a>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { PastRace } from '../../types/media'

defineProps<{
  races: PastRace[]
}>()
</script>
