<template>
  <section id="inicio" class="relative min-h-screen bg-[#D71920]">
    <div class="hero-copy relative z-10">
      <div class="grid h-screen place-items-center overflow-hidden bg-[#D71920]">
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

      <div class="absolute bottom-8 left-5 hidden flex-col gap-4 sm:flex-row md:bottom-10 md:left-10">
        <a :href="`/carreras/${race.slug}`" class="rounded-full bg-white px-8 py-4 text-center text-sm font-black uppercase tracking-[0.14em] text-[#111111] shadow-2xl shadow-[#9E0B0F]/20 transition hover:-translate-y-1">
          Comprar boleto
        </a>
        <a href="#carreras" class="rounded-full border border-white/45 px-8 py-4 text-center text-sm font-black uppercase tracking-[0.14em] text-white transition hover:-translate-y-1 hover:bg-white/10">
          Ver carreras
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
