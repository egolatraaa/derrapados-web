<template>
  <div class="min-h-screen bg-[#f7f7f5] px-5 py-8 text-[#111111] md:px-10 md:py-12">
    <div class="mx-auto max-w-7xl">
      <header class="mb-12 flex items-start justify-between gap-6">
        <div>
          <h1 class="display-font text-4xl leading-tight md:text-6xl">Administrar sitio</h1>
          <p class="mt-4 max-w-xl text-base text-black/45">Cambia las imagenes y fotos que aparecen en la pagina.</p>
        </div>

        <NuxtLink to="/" class="shrink-0 rounded-full bg-white px-4 py-2 text-xs font-bold text-black/60 shadow-[0_12px_40px_rgba(0,0,0,0.04)] transition hover:text-black">
          Ver sitio
        </NuxtLink>
      </header>

      <div class="grid gap-6 xl:grid-cols-[1.08fr_0.92fr]">
        <section class="rounded-[2.5rem] bg-white p-6 shadow-[0_24px_90px_rgba(0,0,0,0.045)] md:p-8">
          <div class="mb-8 flex flex-col gap-2">
            <h2 class="text-3xl font-semibold tracking-tight md:text-4xl">Imagen principal</h2>
            <p class="max-w-lg text-sm leading-relaxed text-black/45">Sube el banner que se vera al entrar. Usa una imagen para computadora y otra para celular.</p>
          </div>

          <form class="space-y-7" @submit.prevent="saveHero">
            <label class="flex items-center justify-between gap-4 rounded-[1.6rem] bg-[#f7f7f5] p-4">
              <span>
                <span class="block text-base font-medium">Mostrar imagen principal</span>
                <span class="mt-1 block text-sm text-black/45">Si esta apagado, el sitio inicia directo en carreras anteriores.</span>
              </span>
              <input v-model="heroForm.enabled" class="h-5 w-5 accent-[#111111]" type="checkbox">
            </label>

            <label class="block">
              <span class="mb-3 block text-xs font-bold uppercase tracking-[0.18em] text-black/35">Nombre de la carrera</span>
              <input v-model="heroForm.title" class="w-full rounded-[1.4rem] bg-[#f5f5f3] px-5 py-4 text-lg font-medium outline-none transition focus:bg-[#eeeeeb]" type="text" placeholder="Ej. Rayo en la ruta">
            </label>

            <div class="grid gap-5 md:grid-cols-2">
              <label class="block rounded-[2rem] bg-[#f7f7f5] p-4">
                <span class="mb-3 block text-xs font-bold uppercase tracking-[0.18em] text-black/35">Computadora</span>
                <img :src="previewUrl(heroForm.heroImage)" alt="Imagen para computadora" class="mb-4 h-56 w-full rounded-[1.5rem] object-cover">
                <p class="mb-4 text-sm leading-relaxed text-black/45">Banner horizontal para pantallas grandes. Recomendado: 1920 x 1080 px o mas, formato JPG, PNG o WebP.</p>
                <input :disabled="isUploading" class="block w-full text-sm text-black/50 file:mr-4 file:rounded-full file:border-0 file:bg-white file:px-4 file:py-2 file:text-sm file:font-bold file:text-black/70 disabled:opacity-50" type="file" accept="image/png,image/jpeg,image/webp" @change="event => uploadFile(event, 'heroImage')">
              </label>

              <label class="block rounded-[2rem] bg-[#f7f7f5] p-4">
                <span class="mb-3 block text-xs font-bold uppercase tracking-[0.18em] text-black/35">Celular</span>
                <img :src="previewUrl(heroForm.mobileHeroImage)" alt="Imagen para celular" class="mb-4 h-56 w-full rounded-[1.5rem] object-cover">
                <p class="mb-4 text-sm leading-relaxed text-black/45">Banner vertical para telefonos. Recomendado: 1080 x 1920 px, dejando textos importantes al centro.</p>
                <input :disabled="isUploading" class="block w-full text-sm text-black/50 file:mr-4 file:rounded-full file:border-0 file:bg-white file:px-4 file:py-2 file:text-sm file:font-bold file:text-black/70 disabled:opacity-50" type="file" accept="image/png,image/jpeg,image/webp" @change="event => uploadFile(event, 'mobileHeroImage')">
              </label>
            </div>

            <div class="flex flex-col gap-3 sm:flex-row sm:items-center">
              <button :disabled="isSavingHero || isUploading" class="rounded-full bg-[#111111] px-7 py-4 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-black disabled:translate-y-0 disabled:opacity-45">
                {{ isSavingHero ? 'Guardando...' : 'Guardar imagen principal' }}
              </button>
              <p v-if="message" class="text-sm text-black/45">{{ message }}</p>
            </div>
          </form>
        </section>

        <section class="rounded-[2.5rem] bg-white p-6 shadow-[0_24px_90px_rgba(0,0,0,0.045)] md:p-8">
          <div class="mb-8">
            <h2 class="text-3xl font-semibold tracking-tight md:text-4xl">Carreras anteriores</h2>
            <p class="mt-2 text-sm text-black/45">Agrega eventos pasados con una imagen, fecha y lugar.</p>
          </div>

          <form class="space-y-5" @submit.prevent="createPastRace">
            <input v-model="raceForm.title" class="w-full rounded-[1.4rem] bg-[#f5f5f3] px-5 py-4 text-base font-medium outline-none focus:bg-[#eeeeeb]" placeholder="Nombre de la carrera">

            <div class="grid gap-4 sm:grid-cols-2">
              <input v-model="raceForm.location" class="w-full rounded-[1.4rem] bg-[#f5f5f3] px-5 py-4 text-base outline-none focus:bg-[#eeeeeb]" placeholder="Lugar">
              <input v-model="raceForm.date" class="w-full rounded-[1.4rem] bg-[#f5f5f3] px-5 py-4 text-base outline-none focus:bg-[#eeeeeb]" placeholder="Fecha">
            </div>

            <label class="block rounded-[2rem] bg-[#f7f7f5] p-4">
              <span class="mb-3 block text-xs font-bold uppercase tracking-[0.18em] text-black/35">Imagen</span>
              <img v-if="raceForm.bannerImage" :src="previewUrl(raceForm.bannerImage)" alt="Imagen de carrera" class="mb-4 h-44 w-full rounded-[1.5rem] object-cover">
              <div v-else class="mb-4 grid h-44 place-items-center rounded-[1.5rem] bg-white text-sm text-black/35">Sin imagen</div>
              <p class="mb-4 text-sm leading-relaxed text-black/45">Imagen para la tarjeta de una carrera pasada. Recomendado: 1600 x 1000 px o formato horizontal similar.</p>
              <input :disabled="isUploading" class="block w-full text-sm text-black/50 file:mr-4 file:rounded-full file:border-0 file:bg-white file:px-4 file:py-2 file:text-sm file:font-bold file:text-black/70 disabled:opacity-50" type="file" accept="image/png,image/jpeg,image/webp" @change="event => uploadFile(event, 'raceBanner')">
            </label>

            <button :disabled="isUploading" class="rounded-full bg-[#111111] px-7 py-4 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-black disabled:translate-y-0 disabled:opacity-45">
              {{ isUploading ? 'Subiendo imagen...' : 'Agregar carrera' }}
            </button>
          </form>
        </section>
      </div>

      <section class="mt-6 rounded-[2.5rem] bg-white p-6 shadow-[0_24px_90px_rgba(0,0,0,0.045)] md:p-8">
        <div class="mb-8 flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div>
            <h2 class="text-3xl font-semibold tracking-tight md:text-4xl">Vista previa</h2>
            <p class="mt-2 text-sm text-black/45">Lo que ya esta guardado en el sitio.</p>
          </div>
        </div>

        <div class="grid gap-8 xl:grid-cols-[0.95fr_1.05fr]">
          <div>
            <h3 class="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-black/35">Carreras</h3>
            <div class="space-y-3">
              <article v-for="race in site.pastRaces" :key="race.id || race.slug" class="flex items-center gap-4 rounded-[1.6rem] bg-[#f7f7f5] p-3">
                <img :src="previewUrl(race.bannerImage)" :alt="race.title" class="h-20 w-24 rounded-[1.2rem] object-cover">
                <div class="min-w-0 flex-1">
                  <p class="truncate text-lg font-medium">{{ race.title }}</p>
                  <p class="mt-1 truncate text-sm text-black/45">{{ race.location }} · {{ race.date }}</p>
                </div>
                <button class="rounded-full px-3 py-2 text-xs font-bold text-black/30 transition hover:bg-white hover:text-[#D71920]" @click="deletePastRace(race.id)">
                  Eliminar
                </button>
              </article>
            </div>
          </div>

          <div>
            <div class="mb-4 flex items-center justify-between gap-4">
              <h3 class="text-sm font-bold uppercase tracking-[0.18em] text-black/35">Momentos</h3>
              <form class="flex items-center gap-3" @submit.prevent="createPhoto">
                <input v-model="photoForm.alt" class="hidden rounded-full bg-[#f5f5f3] px-4 py-3 text-sm outline-none focus:bg-[#eeeeeb] md:block" placeholder="Descripcion">
                <label class="cursor-pointer rounded-full bg-[#f5f5f3] px-4 py-3 text-xs font-bold text-black/55 transition hover:bg-[#eeeeeb]">
                  Subir foto 1200 x 1200
                  <input class="hidden" type="file" accept="image/png,image/jpeg,image/webp" @change="event => uploadFile(event, 'photo')">
                </label>
                <button class="rounded-full bg-[#111111] px-4 py-3 text-xs font-bold text-white">Agregar</button>
              </form>
            </div>

            <div class="grid grid-cols-2 gap-3 md:grid-cols-3">
              <article v-for="photo in site.momentPhotos" :key="photo.id || photo.src" class="group relative overflow-hidden rounded-[1.5rem] bg-[#f7f7f5]">
                <img :src="previewUrl(photo.src)" :alt="photo.alt" class="h-40 w-full object-cover">
                <button class="absolute right-2 top-2 rounded-full bg-white/90 px-3 py-2 text-xs font-bold text-black/35 opacity-0 transition group-hover:opacity-100 hover:text-[#D71920]" @click="deletePhoto(photo.id)">
                  Eliminar
                </button>
              </article>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { GalleryPhoto, PastRace } from '../types/media'
import type { Race } from '../types/race'

interface AdminPastRace extends PastRace { id?: number }
interface AdminPhoto extends GalleryPhoto { id?: number }
interface SiteContent {
  featuredRace: Race & { enabled: boolean, heroImage: string }
  pastRaces: AdminPastRace[]
  momentPhotos: AdminPhoto[]
}

useSeoMeta({ title: 'Panel | Derrapados' })

const { data, refresh } = await useFetch<SiteContent>('/api/site')

const site = computed(() => data.value || {
  featuredRace: { enabled: true, title: '', slug: '', date: '', place: '', tag: '', status: 'published', copy: '', heroImage: '', mobileHeroImage: '', theme: 'mcqueen' },
  pastRaces: [],
  momentPhotos: [],
} as SiteContent)

const heroForm = reactive({
  enabled: site.value.featuredRace.enabled !== false,
  title: site.value.featuredRace.title,
  heroImage: site.value.featuredRace.heroImage,
  mobileHeroImage: site.value.featuredRace.mobileHeroImage || site.value.featuredRace.heroImage,
})

const raceForm = reactive({ title: '', location: '', date: '', bannerImage: '' })
const photoForm = reactive({ src: '', alt: '' })
const isUploading = ref(false)
const isSavingHero = ref(false)
const message = ref('')

async function uploadFile(event: Event, target: 'heroImage' | 'mobileHeroImage' | 'raceBanner' | 'photo') {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return

  isUploading.value = true
  message.value = 'Subiendo imagen...'

  try {
    const formData = new FormData()
    formData.append('file', file)
    const response = await $fetch<{ url: string }>('/api/admin/upload', { method: 'POST', body: formData })

    if (target === 'heroImage') heroForm.heroImage = response.url
    if (target === 'mobileHeroImage') heroForm.mobileHeroImage = response.url
    if (target === 'raceBanner') raceForm.bannerImage = response.url
    if (target === 'photo') photoForm.src = response.url

    message.value = 'Imagen subida. No olvides guardar.'
  }
  catch (error) {
    console.error(error)
    message.value = 'No se pudo subir la imagen.'
  }
  finally {
    input.value = ''
    isUploading.value = false
  }
}

async function saveHero() {
  isSavingHero.value = true
  message.value = 'Guardando cambios...'

  try {
    await $fetch('/api/admin/settings', { method: 'PUT', body: { ...heroForm, slug: slugify(heroForm.title) } })
    await refresh()
    syncHeroForm()
    message.value = 'Imagen principal guardada.'
  }
  catch (error) {
    console.error(error)
    message.value = 'No se pudo guardar.'
  }
  finally {
    isSavingHero.value = false
  }
}

async function createPastRace() {
  if (!raceForm.title || !raceForm.location || !raceForm.date || !raceForm.bannerImage) {
    message.value = 'Completa nombre, lugar, fecha e imagen.'
    return
  }

  await $fetch('/api/admin/past-races', { method: 'POST', body: { ...raceForm, slug: slugify(raceForm.title) } })
  Object.assign(raceForm, { title: '', location: '', date: '', bannerImage: '' })
  await refresh()
  message.value = 'Carrera agregada.'
}

async function deletePastRace(id?: number) {
  if (!id) return
  await $fetch(`/api/admin/past-races/${id}`, { method: 'DELETE' })
  await refresh()
}

async function createPhoto() {
  if (!photoForm.src) {
    message.value = 'Primero sube una foto.'
    return
  }

  if (!photoForm.alt) photoForm.alt = 'Foto de Derrapados'
  await $fetch('/api/admin/photos', { method: 'POST', body: photoForm })
  Object.assign(photoForm, { src: '', alt: '' })
  await refresh()
  message.value = 'Foto agregada.'
}

async function deletePhoto(id?: number) {
  if (!id) return
  await $fetch(`/api/admin/photos/${id}`, { method: 'DELETE' })
  await refresh()
}

function slugify(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '') || 'carrera'
}

function syncHeroForm() {
  heroForm.enabled = site.value.featuredRace.enabled !== false
  heroForm.title = site.value.featuredRace.title
  heroForm.heroImage = site.value.featuredRace.heroImage
  heroForm.mobileHeroImage = site.value.featuredRace.mobileHeroImage || site.value.featuredRace.heroImage
}

function previewUrl(src?: string) {
  if (!src) return ''
  const separator = src.includes('?') ? '&' : '?'

  return `${src}${separator}v=${encodeURIComponent(src)}`
}
</script>
