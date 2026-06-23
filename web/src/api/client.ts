import { env } from '@/env'

const baseUrl = env.VITE_BACKEND_URL

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

export async function client<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${baseUrl}/${path}`, init)

  if (!response.ok) {
    let message = response.statusText

    try {
      const body = await response.json() as { message?: string }
      if (body.message) message = body.message
    } catch {
      // response body is not JSON
    }

    throw new ApiError(message, response.status)
  }

  return await response.json() as T
}
