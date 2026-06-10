import { useDb } from '../../utils/db'

export default defineEventHandler(async (event) => {
  const body = await readBody<{
    enabled?: boolean
    title?: string
    slug?: string
    heroImage?: string
    mobileHeroImage?: string
  }>(event)

  const db = useDb()
  const update = db.prepare('INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value')

  if (typeof body.enabled === 'boolean') update.run('featured_race_enabled', body.enabled ? '1' : '0')
  if (body.title) update.run('featured_race_title', body.title)
  if (body.slug) update.run('featured_race_slug', body.slug)
  if (body.heroImage) update.run('featured_race_hero_image', body.heroImage)
  if (body.mobileHeroImage) update.run('featured_race_mobile_hero_image', body.mobileHeroImage)

  return { ok: true }
})
