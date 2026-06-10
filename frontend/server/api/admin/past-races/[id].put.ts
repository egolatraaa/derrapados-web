import { useDb } from '../../../utils/db'

export default defineEventHandler(async (event) => {
  const id = Number(getRouterParam(event, 'id'))
  const body = await readBody<{
    title: string
    slug: string
    location: string
    date: string
    bannerImage: string
    sortOrder?: number
  }>(event)

  const db = useDb()
  db.prepare(`
    UPDATE past_races
    SET title = @title, slug = @slug, location = @location, date = @date, banner_image = @bannerImage, sort_order = @sortOrder
    WHERE id = @id
  `).run({ ...body, id, sortOrder: body.sortOrder ?? 0 })

  return { ok: true }
})
