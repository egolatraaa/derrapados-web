import { useDb } from '../../utils/db'

export default defineEventHandler(async (event) => {
  const body = await readBody<{ src: string, alt: string, sortOrder?: number }>(event)

  if (!body.src || !body.alt) {
    throw createError({ statusCode: 400, statusMessage: 'Faltan campos obligatorios.' })
  }

  const db = useDb()
  const result = db.prepare('INSERT INTO gallery_photos (src, alt, sort_order) VALUES (?, ?, ?)').run(body.src, body.alt, body.sortOrder ?? 0)

  return { ok: true, id: result.lastInsertRowid }
})
