import { mkdirSync, writeFileSync } from 'node:fs'
import { extname, join } from 'node:path'

const allowedTypes = new Set(['image/jpeg', 'image/png', 'image/webp'])

export async function saveUploadedImage(file: { filename?: string, type?: string, data: Buffer | Uint8Array }) {
  if (!file.type || !allowedTypes.has(file.type)) {
    throw createError({ statusCode: 400, statusMessage: 'Solo se permiten imagenes JPG, PNG o WEBP.' })
  }

  const uploadDir = join(process.cwd(), 'public', 'uploads')
  mkdirSync(uploadDir, { recursive: true })

  const originalExtension = extname(file.filename || '')
  const extension = originalExtension || mimeToExtension(file.type)
  const filename = `${Date.now()}-${crypto.randomUUID()}${extension}`
  const fullPath = join(uploadDir, filename)

  writeFileSync(fullPath, file.data)

  return `/uploads/${filename}`
}

function mimeToExtension(type: string) {
  const extensions: Record<string, string> = {
    'image/jpeg': '.jpg',
    'image/png': '.png',
    'image/webp': '.webp',
  }

  return extensions[type] || '.webp'
}
