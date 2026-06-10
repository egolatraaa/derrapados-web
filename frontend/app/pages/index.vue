<template>
  <div class="min-h-screen overflow-hidden bg-[#214f38] text-orange-50">
    <SiteNavbar :logo-src="logoSrc" />

    <main>
      <HeroSection :race="site.featuredRace" />
      <PastRacesSection :races="site.pastRaces" />
      <GallerySection :photos="site.momentPhotos" :max-visible="8" />
      <RegistrationSection />
    </main>
  </div>
</template>

<script setup lang="ts">
import SiteNavbar from '../components/SiteNavbar.vue'
import GallerySection from '../components/sections/GallerySection.vue'
import HeroSection from '../components/sections/HeroSection.vue'
import PastRacesSection from '../components/sections/PastRacesSection.vue'
import RegistrationSection from '../components/sections/RegistrationSection.vue'
import type { GalleryPhoto, PastRace } from '../types/media'
import type { Race } from '../types/race'

useSeoMeta({
  title: 'Derrapados | Carreras tematicas, cerros y atardeceres',
  description: 'Organiza e inscribete a carreras tematicas con energia de cerro, naturaleza, atardeceres y pagos en linea.',
  ogTitle: 'Derrapados | Carreras tematicas',
  ogDescription: 'Rutas con tierra, atardeceres y temas como Rayo McQueen y Mario Kart.',
})

const logoSrc = '/logos/derrapadosblanco.webp'

interface SiteContent {
  featuredRace: Race & { heroImage: string }
  pastRaces: PastRace[]
  momentPhotos: GalleryPhoto[]
}

const fallbackSite: SiteContent = {
  featuredRace: {
    title: 'Rayo en la ruta',
    slug: 'rayo-en-la-ruta',
    date: '28 Jul',
    place: 'Proxima',
    tag: 'Velocidad',
    status: 'published',
    featured: true,
    copy: 'Rojo intenso, asfalto, energia familiar y una meta digna de pelicula.',
    priceFrom: '$350',
    capacity: 320,
    heroImage: '/assets/persona-rayo.webp',
    mobileHeroImage: '/assets/persona-rayo.webp',
    cardImage: '/assets/persona-rayo.webp',
    theme: 'mcqueen',
  },
  pastRaces: [
    {
      title: 'Rayo en la ruta',
      slug: 'rayo-en-la-ruta',
      date: '28 Jul',
      location: 'Leon, Gto.',
      bannerImage: '/assets/persona-rayo.webp',
      photos: [
        { src: '/assets/persona-rayo.webp', alt: 'Recuerdo de Rayo en la ruta' },
      ],
    },
  ],
  momentPhotos: [
    { src: '/assets/persona-rayo.webp', alt: 'Momento de carrera Derrapados' },
    { src: '/assets/persona-rayo.webp', alt: 'Corredor Derrapados' },
    { src: '/assets/persona-rayo.webp', alt: 'Meta Derrapados' },
    { src: '/assets/persona-rayo.webp', alt: 'Ruta Derrapados' },
  ],
}

const { data } = await useFetch<SiteContent>('/api/site', {
  default: () => fallbackSite,
})

const site = computed(() => data.value || fallbackSite)

onMounted(async () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const { gsap } = await import('gsap')
  const { ScrollTrigger } = await import('gsap/ScrollTrigger')

  gsap.registerPlugin(ScrollTrigger)

  gsap.from('.hero-copy > *', {
    y: 42,
    opacity: 0,
    duration: 0.9,
    stagger: 0.12,
    ease: 'power3.out',
  })

  gsap.utils.toArray<HTMLElement>('.reveal').forEach((el) => {
    gsap.from(el, {
      y: 55,
      opacity: 0,
      duration: 0.85,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 82%',
      },
    })
  })
})
</script>
