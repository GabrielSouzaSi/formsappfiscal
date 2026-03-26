import fs from "node:fs"
import path from "node:path"
import { pipeline } from "node:stream/promises"
import type { MultipartFile } from "@fastify/multipart"

export async function saveMultipartFile(file: MultipartFile) {
    const uploadsDir = path.resolve(process.cwd(), "uploads")

    if (!fs.existsSync(uploadsDir)) {
        fs.mkdirSync(uploadsDir, { recursive: true })
    }

    const safeFileName = `${Date.now()}-${file.filename.replace(/\s+/g, "_")}`
    const filePath = path.join(uploadsDir, safeFileName)

    await pipeline(file.file, fs.createWriteStream(filePath))

    return {
        originalName: file.filename,
        storedName: safeFileName,
        mimetype: file.mimetype,
        path: filePath,
        fieldname: file.fieldname,
    }
}