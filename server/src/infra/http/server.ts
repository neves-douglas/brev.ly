import { env } from '@/env'
import { fastifyCors } from '@fastify/cors'
import fastifySwagger from '@fastify/swagger'
import fastifySwaggerUi from '@fastify/swagger-ui'
import { fastify } from 'fastify'
import {
  jsonSchemaTransform,
  serializerCompiler,
  validatorCompiler,
} from 'fastify-type-provider-zod'
import { globalErrorHandler } from './global-error-handle'
import { createLinkRoute } from './routes/create-link'
import { exportLinksRoute } from './routes/export-link'
import { getAllLinksRoute } from './routes/get-all-links'
import { getLinkRoute } from './routes/get-link'
import { removeLinkRoute } from './routes/remove-link'

const server = fastify()

server.setValidatorCompiler(validatorCompiler)
server.setSerializerCompiler(serializerCompiler)
server.setErrorHandler(globalErrorHandler)

server.register(fastifyCors, {
  origin: env.CORS_ORIGINS,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
})

server.register(fastifySwagger, {
  openapi: {
    info: {
      title: 'Brev.ly Server',
      version: '1.0.0',
    },
  },
  transform: jsonSchemaTransform,
})

server.register(fastifySwaggerUi, { routePrefix: '/docs' })

server.register(createLinkRoute)
server.register(removeLinkRoute)
server.register(exportLinksRoute)
server.register(getLinkRoute)
server.register(getAllLinksRoute)

server
  .listen({
    port: env.PORT,
    host: '0.0.0.0',
  })
  .then(() => {
    console.log(`HTTP Server running on port ${env.PORT}!`)
  })
