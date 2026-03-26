import Fastify from "fastify"
import cors from "@fastify/cors"
import multipart from "@fastify/multipart"
import { formsRoutes } from "./routes/forms.js"
import { formSchemasRoutes } from "./routes/formSchemas.js"

const app = Fastify({ logger: true })

async function bootstrap() {
    await app.register(cors, { origin: true })
    await app.register(multipart, {
        attachFieldsToBody: false,
        limits: {
            fileSize: 20 * 1024 * 1024, // 20MB
        }
    })
    await app.register(formSchemasRoutes, {
        prefix: "/form-schemas",
    })
    await app.register(formsRoutes, { prefix: "/forms" })

    await app.listen({ port: 3333, host: "0.0.0.0" })
}

bootstrap()