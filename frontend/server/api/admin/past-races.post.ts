import { useDb } from '../../utils/db'

export default defineEventHandler(async (event) => {
  const body = await readBody<{
    title: string
    slug: string
    location: string
    date: string
    bannerImage: string
    sortOrder?: number
  }>(event)

  if (!body.title || !body.slug || !body.location || !body.date || !body.bannerImage) {
    throw createError({ statusCode: 400, statusMessage: 'Faltan campos obligatorios.' })
  }

  const db = useDb()
  const result = db.prepare(`
    INSERT INTO past_races (title, slug, location, date, banner_image, sort_order)
    VALUES (@title, @slug, @location, @date, @bannerImage, @sortOrder)
  `).run({ ...body, sortOrder: body.sortOrder ?? 0 })

  return { ok: true, id: result.lastInsertRowid }
})
