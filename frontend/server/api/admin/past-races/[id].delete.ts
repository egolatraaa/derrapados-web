import { useDb } from '../../../utils/db'

export default defineEventHandler((event) => {
  const id = Number(getRouterParam(event, 'id'))
  const db = useDb()

  db.prepare('DELETE FROM past_races WHERE id = ?').run(id)

  return { ok: true }
})
