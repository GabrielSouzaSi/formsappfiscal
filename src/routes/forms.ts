import type { FastifyInstance } from "fastify"
import { saveMultipartFile } from "../utils/saveMultipartFile.js"

type JsonFormBody = {
    data: Record<string, unknown>
}

export async function formsRoutes(app: FastifyInstance) {
    // rota simples para teste
    app.get("/", async () => {
        return { ok: true, message: "Forms API online" }
    })

    // 1) Recebe somente os campos do formulário em JSON
    app.post<{ Params: { schemaId: string }; Body: JsonFormBody }>(
        "/:schemaId/json",
        async (request, reply) => {
            const { schemaId } = request.params
            const body = request.body

            if (!body?.data || typeof body.data !== "object") {
                return reply.status(400).send({
                    message: "Body inválido. Envie no formato: { data: {...} }",
                })
            }

            // aqui você poderia salvar no banco
            const formData = body.data

            return reply.status(201).send({
                message: "Formulário JSON recebido com sucesso",
                schemaId,
                receivedAt: new Date().toISOString(),
                data: formData,
            })
        },
    )

    // 2) Recebe campos + imagens via multipart/form-data
    app.post<{ Params: { schemaId: string } }>(
        "/:schemaId/multipart",
        async (request, reply) => {
            const { schemaId } = request.params

            const fields: Record<string, unknown> = {}
            const files: Array<{
                originalName: string
                storedName: string
                mimetype: string
                path: string
                fieldname: string
            }> = []

            const parts = request.parts()

            for await (const part of parts) {
                if (part.type === "file") {
                    const saved = await saveMultipartFile(part)
                    files.push(saved)
                    continue
                }

                // campos simples
                if (part.type === "field") {
                    const key = part.fieldname
                    const value = part.value

                    // tenta converter JSON quando vier string JSON
                    if (typeof value === "string") {
                        const trimmed = value.trim()

                        if (
                            (trimmed.startsWith("{") && trimmed.endsWith("}")) ||
                            (trimmed.startsWith("[") && trimmed.endsWith("]"))
                        ) {
                            try {
                                fields[key] = JSON.parse(trimmed)
                                continue
                            } catch {
                                // cai para string normal
                            }
                        }
                    }

                    // se repetir o mesmo campo, vira array
                    if (key in fields) {
                        const current = fields[key]
                        if (Array.isArray(current)) {
                            current.push(value)
                            fields[key] = current
                        } else {
                            fields[key] = [current, value]
                        }
                    } else {
                        fields[key] = value
                    }
                }
            }

            // exemplo: house[] e fotos[] vão cair em files com fieldname correspondente
            const groupedFiles = files.reduce<Record<string, unknown[]>>((acc, file) => {
                const normalizedField = file.fieldname.replace(/\[\]$/, "")

                if (!acc[normalizedField]) {
                    acc[normalizedField] = []
                }

                acc[normalizedField].push(file)
                return acc
            }, {})

            console.log("===== FORM RECEBIDO =====")
            console.log("schemaId:", schemaId)
            console.log("FIELDS:", JSON.stringify(fields, null, 2))
            console.log("FILES:", JSON.stringify(groupedFiles, null, 2))
            console.log("=========================")

            return reply.status(201).send({
                message: "Formulário multipart recebido com sucesso",
                schemaId,
                receivedAt: new Date().toISOString(),
                fields,
                files: groupedFiles,
            })
        },
    )
}