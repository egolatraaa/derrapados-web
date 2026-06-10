import { useDb } from '../utils/db'

export default defineEventHandler(() => {
  const db = useDb()
  const settingsRows = db.prepare('SELECT key, value FROM settings').all() as Array<{ key: string, value: string }>
  const settings = Object.fromEntries(settingsRows.map((row) => [row.key, row.value]))
  const pastRaces = db.prepare(`
    SELECT id, title, slug, location, date, banner_image as bannerImage
    FROM past_races
    ORDER BY sort_order ASC, id DESC
  `).all()
  const momentPhotos = db.prepare(`
    SELECT id, src, alt
    FROM gallery_photos
    ORDER BY sort_order ASC, id DESC
  `).all()

  return {
    featuredRace: {
      enabled: settings.featured_race_enabled !== '0',
      title: settings.featured_race_title,
      slug: settings.featured_race_slug,
      date: '',
      place: '',
      tag: '',
      status: 'published',
      featured: true,
      copy: '',
      heroImage: settings.featured_race_hero_image || settings.featured_race_mobile_hero_image,
      mobileHeroImage: settings.featured_race_mobile_hero_image || settings.featured_race_hero_image,
      theme: 'mcqueen',
    },
    pastRaces,
    momentPhotos,
  }
})
