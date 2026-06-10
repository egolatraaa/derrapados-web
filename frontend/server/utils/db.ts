import { mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import Database from 'better-sqlite3'

const dbPath = join(process.cwd(), 'server', 'data', 'app.db')
mkdirSync(dirname(dbPath), { recursive: true })

const db = new Database(dbPath)
db.pragma('journal_mode = WAL')

db.exec(`
  CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS past_races (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    location TEXT NOT NULL,
    date TEXT NOT NULL,
    banner_image TEXT NOT NULL,
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS gallery_photos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    src TEXT NOT NULL,
    alt TEXT NOT NULL,
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
`)

const defaultSettings = {
  featured_race_enabled: '1',
  featured_race_title: 'Rayo en la ruta',
  featured_race_slug: 'rayo-en-la-ruta',
  featured_race_hero_image: '/assets/persona-rayo.webp',
  featured_race_mobile_hero_image: '/assets/persona-rayo.webp',
}

const insertSetting = db.prepare('INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)')
for (const [key, value] of Object.entries(defaultSettings)) {
  insertSetting.run(key, value)
}

const raceCount = db.prepare('SELECT COUNT(*) as count FROM past_races').get() as { count: number }
if (raceCount.count === 0) {
  const insertRace = db.prepare(`
    INSERT INTO past_races (title, slug, location, date, banner_image, sort_order)
    VALUES (@title, @slug, @location, @date, @bannerImage, @sortOrder)
  `)

  insertRace.run({ title: 'Rayo en la ruta', slug: 'rayo-en-la-ruta', location: 'Leon, Gto.', date: '28 Jul', bannerImage: '/assets/persona-rayo.webp', sortOrder: 1 })
  insertRace.run({ title: 'Mario Kart Run', slug: 'mario-kart-run', location: 'Ruta arcoiris', date: 'Pronto', bannerImage: '/assets/persona-rayo.webp', sortOrder: 2 })
}

const photoCount = db.prepare('SELECT COUNT(*) as count FROM gallery_photos').get() as { count: number }
if (photoCount.count === 0) {
  const insertPhoto = db.prepare('INSERT INTO gallery_photos (src, alt, sort_order) VALUES (?, ?, ?)')
  for (let index = 1; index <= 10; index += 1) {
    insertPhoto.run('/assets/persona-rayo.webp', `Momento Derrapados ${index}`, index)
  }
}

export function useDb() {
  return db
}
