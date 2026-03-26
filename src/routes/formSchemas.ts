import type { FastifyInstance } from "fastify"

const schemas = {
    fundiary_v1: {
        id: "fundiary_v1",
        title: "Atividade Fiscal",
        endpoint: "http://192.168.1.32:3333/forms/fundiary_v1/multipart",
        schemaVersion: "1.0.0",
        sections: [
            {
                id: "process_info",
                title: "Identificação do Processo",
                layout: [["process_number", "service_order_number"]],
                fields: [
                    {
                        name: "process_number",
                        label: "Número do Processo",
                        type: "process",
                        placeholder: "ex.: 123/2026",
                        required: true,
                        minLength: 4,
                    },
                    {
                        name: "service_order_number",
                        label: "Número do Serviço",
                        type: "process",
                        required: true,
                        minLength: 4,
                    },
                ],
            },
            {
                id: "requester_info",
                title: "Dados do Requerente",
                fields: [
                    {
                        name: "requester_name",
                        label: "Nome do Requerente",
                        type: "text",
                        required: true,
                        minLength: 5,
                    },
                    {
                        name: "doc",
                        label: "CPF ou CNPJ",
                        type: "cpf_cnpj",
                        required: true,
                        placeholder: "CPF ou CNPJ",
                    },
                ],
            },
            {
                id: "address_info",
                title: "Endereço",
                fields: [
                    {
                        name: "address_name",
                        label: "Logradouro",
                        type: "text",
                        required: true,
                        minLength: 3,
                    },
                    {
                        name: "address_number",
                        label: "Número",
                        type: "text",
                        required: true,
                        minLength: 2,
                    },
                    {
                        name: "address_district",
                        label: "Bairro",
                        type: "text",
                        required: true,
                        minLength: 3,
                    },
                    {
                        name: "gps",
                        label: "Localização (GPS)",
                        type: "location",
                        required: true,
                        buttonLabel: "Marcar Posição",
                        accuracy: "best",
                    },
                ],
            },
            {
                id: "subject",
                title: "Assunto do Relatório",
                fields: [
                    {
                        name: "subject_options",
                        label: "",
                        type: "select",
                        options: [
                            { label: "Renovação", value: "1" },
                            { label: "Autorização", value: "2" },
                        ],
                    },
                ],
            },
            {
                id: "area_info",
                title: "Área do Estabelecimento",
                fields: [
                    {
                        name: "area_value",
                        label: "Tamanho em m²",
                        type: "number",
                        required: true,
                        minLength: 1,
                    },
                ],
            },
            {
                id: "sidewalk_obstruction",
                title: "Passeio obstruído?",
                fields: [
                    {
                        name: "sidewalk_obstruction",
                        label: "",
                        type: "select",
                        options: [
                            { label: "Sim", value: "1" },
                            { label: "Não", value: "0" },
                        ],
                    },
                ],
            },
            {
                id: "observations",
                title: "Observações",
                fields: [
                    {
                        name: "observations",
                        label: "",
                        type: "textarea",
                        placeholder: "Descreva informações adicionais...",
                    },
                ],
            },
            {
                id: "house_photo",
                title: "Foto do Imóvel",
                fields: [
                    {
                        name: "house",
                        label: "Casa",
                        type: "image",
                        source: "both",
                        multiple: true,
                    },
                ],
            },
            {
                id: "midias",
                title: "Mídias",
                fields: [
                    {
                        name: "fotos",
                        label: "Fotos",
                        type: "image",
                        source: "both",
                        multiple: true,
                    },
                ],
            },
        ],
    },
    fundiary_v2: {
        id: "fundiary_v2",
        title: "Atividade Fiscal",
        endpoint: "http://192.168.1.32:3333/forms/fundiary_v2/multipart",
        schemaVersion: "1.0.0",
        sections: [
            {
                id: "process_info",
                title: "Identificação do Processo",
                layout: [["process_number", "service_order_number"]],
                fields: [
                    {
                        name: "process_number",
                        label: "Número do Processo",
                        type: "process",
                        placeholder: "ex.: 123/2026",
                        required: true,
                        minLength: 4,
                    },
                    {
                        name: "service_order_number",
                        label: "Número do Serviço",
                        type: "process",
                        required: true,
                        minLength: 4,
                    },
                ],
            },
            {
                id: "address_info",
                title: "Endereço",
                fields: [
                    {
                        name: "address_name",
                        label: "Logradouro",
                        type: "text",
                        required: true,
                        minLength: 3,
                    },
                    {
                        name: "gps",
                        label: "Localização (GPS)",
                        type: "location",
                        required: true,
                        buttonLabel: "Marcar Posição",
                        accuracy: "best",
                    },
                ],
            },
            {
                id: "subject",
                title: "Assunto do Relatório",
                fields: [
                    {
                        name: "subject_options",
                        label: "",
                        type: "select",
                        options: [
                            { label: "Renovação", value: "1" },
                            { label: "Autorização", value: "2" },
                        ],
                    },
                ],
            },
            {
                id: "midias",
                title: "Mídias",
                fields: [
                    {
                        name: "fotos",
                        label: "Fotos",
                        type: "image",
                        source: "both",
                        multiple: true,
                    },
                ],
            },
        ],
    },
    fundiary_v3: {
        id: "fundiary_v3",
        title: "Formulário Fundiário",
        schemaVersion: "1.0.0",
        endpoint: "/fundiary-inspections",
        sections: [
            {
                id: "identificacao",
                title: "Identificação",
                layout: [
                    ["service_order_number", "process_number"],
                    ["requester_name"],
                    ["requester_contact"],
                    ["address"],
                    ["address_number"],
                    ["lot_number", "block_number", "zone"],
                ],
                fields: [
                    {
                        name: "service_order_number",
                        label: "Nº de Serviço",
                        type: "process",
                        placeholder: "N° de Serviço",
                        required: true,
                    },
                    {
                        name: "process_number",
                        label: "Nº do Processo",
                        type: "process",
                        placeholder: "N° do Processo",
                        required: true,
                    },
                    {
                        name: "requester_name",
                        label: "Requerente",
                        type: "text",
                        placeholder: "Nome do Requerente",
                        required: true,
                    },
                    {
                        name: "requester_contact",
                        label: "Contato",
                        type: "phone",
                        placeholder: "Contato do Requerente",
                    },
                    {
                        name: "address",
                        label: "Endereço",
                        type: "text",
                        placeholder: "Endereço completo",
                        required: true,
                    },
                    {
                        name: "address_number",
                        label: "Nº de Porta",
                        type: "number",
                        placeholder: "Número do Endereço",
                    },
                    {
                        name: "lot_number",
                        label: "Lote",
                        type: "number",
                        placeholder: "N° Lote",
                    },
                    {
                        name: "block_number",
                        label: "Quadra",
                        type: "number",
                        placeholder: "N°",
                    },
                    {
                        name: "zone",
                        label: "Zona",
                        type: "number",
                        placeholder: "Zona",
                    },
                ],
            },
            {
                id: "confrontacoes",
                title: "Confrontações",
                layout: [["confrontation_right", "confrontation_left", "confrontation_back"]],
                fields: [
                    {
                        name: "confrontation_right",
                        label: "Direito",
                        type: "number",
                        placeholder: "Direito",
                    },
                    {
                        name: "confrontation_left",
                        label: "Esq.",
                        type: "number",
                        placeholder: "Esquerdo",
                    },
                    {
                        name: "confrontation_back",
                        label: "Fundos",
                        type: "number",
                        placeholder: "Fundo",
                    }
                ],
            },
            {
                id: "gps",
                title: "GPS",
                fields: [
                    {
                        name: "gps",
                        label: "Localização (GPS)",
                        type: "location",
                        buttonLabel: "Marcar Posição",
                        required: true,
                        accuracy: "best",
                    },
                ],
            },
            {
                id: "classificacao",
                title: "Classificação",
                layout: [
                    ["area_registration_owner"],
                    ["occupation_type_id"],
                    ["use_type_id"],
                    ["environmental_influence_type_id"],
                    ["observations"],
                ],
                fields: [
                    {
                        name: "area_registration_owner",
                        label: "Matrícula da Área/Proprietário",
                        type: "text",
                        placeholder: "Matrícula da Área/Proprietário",
                    },
                    {
                        name: "occupation_type_id",
                        label: "Tipo de Ocupação",
                        type: "select",
                        placeholder: "Ocupação",
                        searchable: true,
                        options: [
                            { label: "Requerente Mora", value: "1" },
                            { label: "Alugado", value: "2" },
                            { label: "Cedido", value: "3" },
                            { label: "Outros", value: "4" },
                        ],
                    },
                    // {
                    //     name: "use_type_id",
                    //     label: "Tipo de Uso",
                    //     type: "select",
                    //     placeholder: "Tipo de Uso",
                    //     options: [
                    //         { label: "Residencial", value: "1" },
                    //         { label: "Comercial", value: "2" },
                    //         { label: "Misto", value: "3" },
                    //         { label: "Abandonado", value: "4" },
                    //         { label: "Baldio", value: "5" },
                    //         { label: "Em Construção", value: "6" },
                    //         { label: "Fechado", value: "7" },
                    //         { label: "Outros", value: "8" }
                    //     ],
                    // },
                    // {
                    //     name: "environmental_influence_type_id",
                    //     label: "Tipo de Influência Ambiental",
                    //     type: "select",
                    //     placeholder: "Tipo de Influência Ambiental",
                    //     options: [
                    //         { label: "Sim", value: "1" },
                    //         { label: "Não", value: "2" }
                    //     ],
                    // },
                    {
                        name: "observations",
                        label: "Observação",
                        type: "textarea",
                        placeholder: "Descreva o assunto.",
                    },
                ],
            },
            {
                id: "midias",
                title: "Mídias",
                fields: [
                    {
                        name: "front_photos",
                        label: "Frente do Lote",
                        type: "image",
                        source: "both",
                        multiple: true,
                    },
                    {
                        name: "port_photos",
                        label: "Foto do Nº de Porta",
                        type: "image",
                        source: "both",
                        multiple: false,
                    },
                    {
                        name: "edification_photos",
                        label: "Edificação",
                        type: "image",
                        source: "both",
                        multiple: true,
                    },
                    {
                        name: "perspective_photos",
                        label: "Perspectiva",
                        type: "image",
                        source: "both",
                        multiple: true,
                    },
                    {
                        name: "extra_photos",
                        label: "Foto Complementar",
                        type: "image",
                        source: "both",
                        multiple: true,
                    },
                ],
            },
        ],
    },
    fundiary_v4: {
        id: "fundiary_v4",
        title: "Localização do Imóvel",
        endpoint: "http://192.168.1.32:3333/forms/fundiary_v4/multipart",
        schemaVersion: "1.0.0",
        sections: [
            {
                id: "gps",
                title: "GPS",
                fields: [
                    {
                        name: "gps",
                        label: "Localização (GPS)",
                        type: "location",
                        buttonLabel: "Marcar Posição",
                        required: true,
                        accuracy: "best",
                    },
                ],
            },
        ],
    },
} as const

export async function formSchemasRoutes(app: FastifyInstance) {
    app.get("/", async () => {
        return Object.values(schemas).map((schema) => ({
            id: schema.id,
            title: schema.title,
            endpoint: schema.endpoint,
            schemaVersion: schema.schemaVersion,
            sections: schema.sections
        }))
    })

    app.get("/:id", async (request, reply) => {
        const { id } = request.params as { id: string }

        const schema = schemas[id as keyof typeof schemas]

        if (!schema) {
            return reply.status(404).send({
                message: "Schema não encontrado",
            })
        }

        return schema
    })
}