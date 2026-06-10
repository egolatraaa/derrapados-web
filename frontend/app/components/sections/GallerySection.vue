<template>
  <section id="galeria" class="bg-[#fff7ed] px-5 py-28 text-[#532814] md:px-10">
    <div class="mx-auto max-w-7xl">
      <div class="mb-12 text-center">
        <h2 class="display-font text-5xl md:text-7xl">Momentos</h2>
      </div>

      <div class="grid auto-rows-[180px] gap-4 md:grid-cols-4 md:auto-rows-[230px]">
        <div v-for="(photo, index) in visiblePhotos" :key="photo.src + index" :class="tileSpan(index)" class="reveal relative overflow-hidden">
          <img :src="photo.src" :alt="photo.alt" class="h-full w-full object-cover">
          <div v-if="index === visiblePhotos.length - 1 && hiddenCount > 0" class="absolute inset-0 grid place-items-center bg-black/55 text-5xl font-black text-white md:text-7xl">
            +{{ hiddenCount }}
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { GalleryPhoto } from '../../types/media'

const props = defineProps<{
  photos: GalleryPhoto[]
  maxVisible?: number
}>()

const maxVisible = computed(() => props.maxVisible ?? 8)
const visiblePhotos = computed(() => props.photos.slice(0, maxVisible.value))
const hiddenCount = computed(() => Math.max(props.photos.length - maxVisible.value, 0))

function tileSpan(index: number) {
  const spans = ['md:col-span-2 md:row-span-2', '', '', 'md:row-span-2', '', 'md:col-span-2', '', '']

  return spans[index] ?? ''
}
</script>
