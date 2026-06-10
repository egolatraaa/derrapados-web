<template>
  <section id="carreras" class="bg-[#f6d7a6] px-5 pb-28 text-[#532814] md:px-10">
    <div class="mx-auto max-w-7xl">
      <div class="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p class="text-sm font-black uppercase tracking-[0.28em] text-[#214f38]">Calendario</p>
          <h2 class="display-font mt-3 text-5xl md:text-7xl">Proximas carreras</h2>
        </div>
        <p class="max-w-xl text-lg leading-relaxed text-[#7c3f23]">
          Cada evento puede tener su propio universo visual: velocidad roja, arcoiris gamer o rutas entre tierra y atardecer.
        </p>
      </div>

      <div class="grid gap-6 md:grid-cols-3">
        <article v-for="race in races" :key="race.title" class="race-card reveal group overflow-hidden rounded-[2.5rem] bg-white shadow-2xl shadow-orange-950/10">
          <div :class="themeClass(race.theme)" class="relative min-h-72 overflow-hidden p-7 text-white">
            <img v-if="race.cardImage" :src="race.cardImage" :alt="race.title" class="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105">
            <div class="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />
            <div v-if="!race.cardImage" class="absolute inset-0 opacity-25" :style="fallbackPattern(race.theme)" />
            <div class="relative flex items-start justify-between">
              <span class="rounded-full bg-white/20 px-4 py-2 text-xs font-black uppercase tracking-[0.2em] backdrop-blur">{{ race.tag }}</span>
              <span class="text-5xl">{{ themeIcon(race.theme) }}</span>
            </div>
            <h3 class="display-font relative mt-20 text-4xl leading-none">{{ race.title }}</h3>
          </div>
          <div class="p-7">
            <p class="text-sm font-black uppercase tracking-[0.2em] text-[#214f38]">{{ race.date }} · {{ race.place }}</p>
            <p class="mt-4 text-lg text-[#7c3f23]">{{ race.copy }}</p>
            <a href="#registro" class="mt-6 inline-flex rounded-full bg-[#532814] px-6 py-3 text-sm font-black uppercase tracking-wide text-white transition group-hover:-translate-y-1">
              Ver inscripcion
            </a>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { Race, RaceTheme } from '../../types/race'

defineProps<{
  races: Race[]
}>()

function themeClass(theme: RaceTheme) {
  const classes = {
    mcqueen: 'bg-gradient-to-br from-red-800 via-red-600 to-orange-500',
    rainbow: 'bg-gradient-to-br from-purple-700 via-sky-500 to-emerald-400',
    nature: 'bg-gradient-to-br from-[#214f38] via-[#7c3f23] to-orange-500',
  }

  return classes[theme]
}

function themeIcon(theme: RaceTheme) {
  const icons = {
    mcqueen: '🏁',
    rainbow: '🌈',
    nature: '⛰️',
  }

  return icons[theme]
}

function fallbackPattern(theme: RaceTheme) {
  const patterns = {
    mcqueen: 'background-image: radial-gradient(circle, rgba(255,255,255,.6) 1px, transparent 2px); background-size: 36px 36px;',
    rainbow: 'background-image: linear-gradient(45deg, rgba(255,255,255,.45) 25%, transparent 25%, transparent 50%, rgba(255,255,255,.45) 50%, rgba(255,255,255,.45) 75%, transparent 75%); background-size: 44px 44px;',
    nature: 'background-image: radial-gradient(circle at 20% 20%, rgba(255,255,255,.35), transparent 16%); background-size: 80px 80px;',
  }

  return patterns[theme]
}
</script>
