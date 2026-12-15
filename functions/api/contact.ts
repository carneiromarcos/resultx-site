interface Env {
  BREVO_API_KEY: string
  BREVO_CONTACT_LIST_ID: string
}

interface ContactPayload {
  nome?: string
  email?: string
  telefone?: string
  empresa?: string
  cargo?: unknown
  desafio?: unknown
  consentimento?: unknown
}

/* Mesmos limites do cliente (src/lib/diagnosis.ts, CHALLENGE_MAX e ROLE_MAX). */
const DESAFIO_MAX = 1000
const CARGO_MAX = 100
const TIME_ZONE = 'America/Sao_Paulo'

/* Data do consentimento no formato do atributo de data da Brevo (YYYY-MM-DD),
   no fuso de São Paulo: um envio às 22h de Brasília conta para o mesmo dia. */
function consentDate(now: Date): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now)
}

function cleanText(value: unknown, max: number): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

/* Cria ou atualiza o contato na Brevo. "duplicate_parameter" conta como
   sucesso: o contato já existe e o pedido não se perde. */
async function saveContact(apiKey: string, email: string, listId: number, attributes: Record<string, string>): Promise<boolean> {
  const res = await fetch('https://api.brevo.com/v3/contacts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'api-key': apiKey },
    body: JSON.stringify({ email, listIds: [listId], attributes, updateEnabled: true }),
  })
  if (res.ok || res.status === 204) return true
  const data = (await res.json().catch(() => ({}))) as { code?: string }
  return data.code === 'duplicate_parameter'
}

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
}

function jsonResponse(body: object, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', ...corsHeaders },
  })
}

export const onRequestPost: PagesFunction<Env> = async (context) => {
  try {
    const { nome, email, telefone, empresa, cargo, desafio, consentimento } =
      (await context.request.json()) as ContactPayload

    // O corpo é JSON de fora: tipo errado é erro do pedido (400), não do servidor.
    if (typeof nome !== 'string' || typeof email !== 'string' || !email.includes('@') || !nome) {
      return jsonResponse({ error: 'Campos obrigatórios faltando' }, 400)
    }

    // Sem consentimento explícito (LGPD), nada é gravado.
    if (consentimento !== true) {
      return jsonResponse({ error: 'Consentimento obrigatório' }, 400)
    }

    const listId = Number(context.env.BREVO_CONTACT_LIST_ID) || 23
    const attributes: Record<string, string> = {
      NOME: nome,
      TELEFONE: typeof telefone === 'string' ? telefone : '',
      NOME_EMPRESA: typeof empresa === 'string' ? empresa : '',
      FONTE_CAPTACAO: 'resultx.app',
      DESAFIO: cleanText(desafio, DESAFIO_MAX),
      CONSENTIMENTO_LGPD: consentDate(new Date()),
    }
    const cargoText = cleanText(cargo, CARGO_MAX)
    const apiKey = context.env.BREVO_API_KEY

    // CARGO é atributo novo (15/12). Se ainda não existir na Brevo e ela
    // recusar o envio, grava o contato sem ele: nenhum pedido se perde.
    let saved = await saveContact(apiKey, email, listId, cargoText ? { ...attributes, CARGO: cargoText } : attributes)
    if (!saved && cargoText) saved = await saveContact(apiKey, email, listId, attributes)

    if (saved) {
      return jsonResponse({ success: true })
    }

    return jsonResponse({ error: 'Erro ao enviar' }, 500)
  } catch {
    return jsonResponse({ error: 'Erro interno' }, 500)
  }
}

export const onRequestOptions: PagesFunction = async () => {
  return new Response(null, { headers: corsHeaders })
}
