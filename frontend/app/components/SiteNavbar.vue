<template>
  <header class="fixed left-0 right-0 top-0 z-50 border-b border-white/15 shadow-2xl shadow-black/10 backdrop-blur-xl">
    <nav class="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 md:px-10">
      <a href="#inicio" class="flex items-center">
        <img :src="logoSrc" alt="Derrapados" class="h-10 w-auto object-contain md:h-14" loading="eager">
      </a>

      <div class="hidden items-center gap-8 text-sm font-bold uppercase tracking-[0.18em] text-orange-50/85 md:flex">
        <a href="#carreras" class="transition hover:text-white">Carreras</a>
        <a href="#experiencia" class="transition hover:text-white">Experiencia</a>
        <a href="#galeria" class="transition hover:text-white">Fotos</a>
      </div>

      <a href="#registro" class="rounded-full bg-white px-5 py-3 text-sm font-black uppercase tracking-wide text-[#214f38] shadow-xl shadow-green-950/20 transition hover:-translate-y-0.5 hover:bg-orange-50">
        Inscribirme
      </a>
    </nav>
  </header>
</template>

<script setup lang="ts">
defineProps<{
  logoSrc: string
}>()
</script>
