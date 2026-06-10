import { saveUploadedImage } from '../../utils/uploads'

export default defineEventHandler(async (event) => {
  const form = await readMultipartFormData(event)
  const file = form?.find((item) => item.name === 'file')

  if (!file || !file.data) {
    throw createError({ statusCode: 400, statusMessage: 'No se recibio imagen.' })
  }

  const url = await saveUploadedImage({ filename: file.filename, type: file.type, data: file.data })

  return { ok: true, url }
})
