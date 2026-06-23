import { pipeline } from 'node:stream/promises'
import { PassThrough, Transform } from 'node:stream'
import { env } from '@/env'
import { db, pg } from '@/infra/db'
import { schema } from '@/infra/db/schemas'
import { uploadFileToStorage } from '@/infra/storage/upload-file-to-storage'
import { makeSuccess } from '@/shared/either'
import { stringify } from 'csv-stringify'
import { desc } from 'drizzle-orm'
import { uuidv7 } from 'uuidv7'

type LinkRow = {
  link: string
  code: string
  accessCount: number
  createdAt: Date
}

export async function exportLinks() {
  const { sql, params } = db
    .select({
      link: schema.links.link,
      code: schema.links.code,
      accessCount: schema.links.accessCount,
      createdAt: schema.links.createdAt,
    })
    .from(schema.links)
    .orderBy(desc(schema.links.createdAt))
    .toSQL()

  const cursor = pg.unsafe(sql, params as string[]).cursor(50)

  const csv = stringify({
    delimiter: ',',
    header: true,
    columns: [
      { key: 'link', header: 'URL Original' },
      { key: 'code', header: 'URL Encurtada' },
      { key: 'access_count', header: 'Contagem de acessos' },
      { key: 'created_at', header: 'Criado em' },
    ],
  })

  const uploadToStorageStream = new PassThrough()
  const frontendUrl = env.FRONTEND_URL.replace(/\/$/, '')

  const convertToCsvPipeline = pipeline(
    cursor,
    new Transform({
      objectMode: true,
      transform(chunks: LinkRow[], _, callback) {
        for (const chunk of chunks) {
          this.push({
            link: chunk.link,
            code: `${frontendUrl}/${chunk.code}`,
            access_count: chunk.accessCount,
            created_at: chunk.createdAt,
          })
        }

        callback()
      },
    }),
    csv,
    uploadToStorageStream,
  )

  const fileName = `${uuidv7()}.csv`
  const uploadToStorage = uploadFileToStorage({
    contentType: 'text/csv',
    folder: 'csv',
    fileName,
    contentStream: uploadToStorageStream,
  })

  const [{ url }] = await Promise.all([uploadToStorage, convertToCsvPipeline])

  return makeSuccess({
    data: {
      url,
      fileName,
    },
  })
}
