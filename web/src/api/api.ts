import type { Link } from '@/store/links.store'
import { client } from './client'

const originalLink = {
  get: async (code: string): Promise<string> => {
    const { link } = await client<Link>(`link/${code}`)
    return link
  },
}

const shortLink = {
  create: async (data: { link: string; code: string }): Promise<Link> => {
    return client<Link>('link', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
  },

  fetch: async (): Promise<Link[]> => {
    return client<Link[]>('link')
  },

  delete: async (code: string): Promise<boolean> => {
    return client<boolean>('link', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code }),
    })
  },

  export: async (): Promise<{ url: string }> => {
    return client<{ url: string }>('link/export')
  },
}

export const http = { originalLink, shortLink }
