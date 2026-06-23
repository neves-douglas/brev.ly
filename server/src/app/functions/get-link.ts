import { DoesNotExistsError } from '@/app/errors/does-not-exists-error'
import { db } from '@/infra/db'
import { schema } from '@/infra/db/schemas'
import { getLinkSchema } from '@/infra/schemas/link-schema'
import { makeError, makeSuccess } from '@/shared/either'
import { eq } from 'drizzle-orm'
import type { z } from 'zod'

type GetLink = z.infer<typeof getLinkSchema>

export async function getLink(data: GetLink) {
  const { code } = getLinkSchema.parse(data)

  const link = await db.query.links.findFirst({
    where(fields, { eq }) {
      return eq(fields.code, code)
    },
  })

  if (!link) {
    return makeError(new DoesNotExistsError())
  }

  await db
    .update(schema.links)
    .set({ accessCount: link.accessCount + 1 })
    .where(eq(schema.links.code, code))

  return makeSuccess({ data: { ...link, accessCount: link.accessCount + 1 } })
}
