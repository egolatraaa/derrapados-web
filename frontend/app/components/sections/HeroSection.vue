<template>
  <section id="inicio" class="relative min-h-[100svh] bg-[#111111]">
    <div class="hero-copy relative z-10">
      <div class="grid h-[100svh] place-items-center overflow-hidden bg-[#111111] md:h-[100dvh]">
        <picture>
          <source v-if="race.mobileHeroImage" media="(max-width: 767px)" :srcset="race.mobileHeroImage">
          <img
            :src="race.heroImage"
            :alt="`Banner oficial de ${race.title}`"
            class="h-full w-full object-cover object-center"
            fetchpriority="high"
          >
        </picture>
      </div>

      <div class="absolute inset-x-4 bottom-4 grid grid-cols-2 gap-2 sm:left-5 sm:right-auto sm:flex sm:flex-row sm:gap-3 md:bottom-5 md:left-10">
        <a :href="`/carreras/${race.slug}`" class="rounded-full bg-white/95 px-4 py-3 text-center text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-[#111111] shadow-[0_18px_50px_rgba(0,0,0,0.22)] backdrop-blur-md transition hover:-translate-y-1 hover:bg-white sm:px-7 sm:py-4 sm:text-sm sm:tracking-[0.12em]">
          Comprar boletos
        </a>
        <a href="#galeria" class="rounded-full border border-white/35 bg-black/25 px-4 py-3 text-center text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-white backdrop-blur-md transition hover:-translate-y-1 hover:bg-white/10 sm:px-7 sm:py-4 sm:text-sm sm:tracking-[0.12em]">
          Ver momentos
        </a>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { Race } from '../../types/race'

defineProps<{
  race: Race & { heroImage: string }
}>()
</script>
