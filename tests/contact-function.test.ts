import { afterEach, describe, expect, it, vi } from 'vitest'
import { onRequestPost } from '../functions/api/contact'

/* A Function grava o cargo (atributo novo CARGO) e não perde o pedido se a
   Brevo recusar o atributo: tenta de novo sem ele. */

type Handler = (context: unknown) => Promise<Response>
const post = onRequestPost as unknown as Handler
const fetchMock = vi.fn()
const env = { BREVO_API_KEY: 'chave-de-teste', BREVO_CONTACT_LIST_ID: '23' }
const body = { nome: 'Pessoa Teste', email: 'teste@example.com', telefone: '5511999990000', empresa: 'Empresa Teste', cargo: '  Gerente Teste  ', desafio: 'Relatório manual', consentimento: true }

function call(payload: object = body) {
  vi.stubGlobal('fetch', fetchMock)
  const request = new Request('https://resultx.app/api/contact', { method: 'POST', body: JSON.stringify(payload) })
  return post({ request, env })
}
const sentAttributes = (index: number) => JSON.parse(fetchMock.mock.calls[index][1].body).attributes

afterEach(() => {
  fetchMock.mockReset()
  vi.unstubAllGlobals()
})

describe('POST /api/contact', () => {
  it('sends the trimmed role as CARGO', async () => {
    fetchMock.mockResolvedValue(new Response(null, { status: 201 }))
    const res = await call()
    expect(await res.json()).toEqual({ success: true })
    expect(fetchMock).toHaveBeenCalledOnce()
    expect(sentAttributes(0)).toMatchObject({ NOME: 'Pessoa Teste', NOME_EMPRESA: 'Empresa Teste', CARGO: 'Gerente Teste', DESAFIO: 'Relatório manual' })
  })

  it('retries without CARGO when Brevo rejects the first attempt', async () => {
    fetchMock
      .mockResolvedValueOnce(new Response(JSON.stringify({ code: 'invalid_parameter' }), { status: 400 }))
      .mockResolvedValueOnce(new Response(null, { status: 201 }))
    const res = await call()
    expect(await res.json()).toEqual({ success: true })
    expect(fetchMock).toHaveBeenCalledTimes(2)
    expect(sentAttributes(1)).not.toHaveProperty('CARGO')
    expect(sentAttributes(1)).toMatchObject({ NOME: 'Pessoa Teste', DESAFIO: 'Relatório manual' })
  })

  it('treats an existing contact as success without retrying', async () => {
    fetchMock.mockResolvedValue(new Response(JSON.stringify({ code: 'duplicate_parameter' }), { status: 400 }))
    const res = await call()
    expect(await res.json()).toEqual({ success: true })
    expect(fetchMock).toHaveBeenCalledOnce()
  })

  it('reports an error when both attempts fail', async () => {
    fetchMock.mockImplementation(() => Promise.resolve(new Response(JSON.stringify({ code: 'unauthorized' }), { status: 401 })))
    const res = await call()
    expect(res.status).toBe(500)
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })

  it('does not retry when no role was sent', async () => {
    fetchMock.mockImplementation(() => Promise.resolve(new Response(JSON.stringify({ code: 'unauthorized' }), { status: 401 })))
    const res = await call({ ...body, cargo: '' })
    expect(res.status).toBe(500)
    expect(fetchMock).toHaveBeenCalledOnce()
    expect(sentAttributes(0)).not.toHaveProperty('CARGO')
  })

  it('rejects requests without consent before calling Brevo', async () => {
    const res = await call({ ...body, consentimento: false })
    expect(res.status).toBe(400)
    expect(fetchMock).not.toHaveBeenCalled()
  })
})
