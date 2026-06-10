import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      title: 'Derrapados | Carreras tematicas en la naturaleza',
      meta: [
        { name: 'description', content: 'Carreras tematicas, rutas de cerro y experiencias deportivas con inscripciones en linea.' },
        { property: 'og:title', content: 'Derrapados | Carreras tematicas' },
        { property: 'og:description', content: 'Corre entre atardeceres, tierra y experiencias tematicas como Rayo McQueen y Mario Kart.' },
        { name: 'theme-color', content: '#b91c1c' },
      ],
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
})
