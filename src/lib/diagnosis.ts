/* Formulário da análise gratuita (antes "diagnóstico"): validação no cliente
   e montagem do envio.

   Contrato de /api/contact (functions/api/contact.ts), que NÃO muda:
     { nome, email, telefone, empresa, cargo, desafio, consentimento }
     → { success: true } | { error }
   A Function grava cargo, desafio e consentimento como atributos da Brevo. */

export interface DiagnosisForm {
  nome: string
  empresa: string
  cargo: string
  email: string
  whatsapp: string
  desafio: string
  consentimento: boolean
}

export type DiagnosisField = keyof DiagnosisForm
export type DiagnosisErrors = Partial<Record<DiagnosisField, string>>

export const EMPTY_DIAGNOSIS: DiagnosisForm = {
  nome: '',
  empresa: '',
  cargo: '',
  email: '',
  whatsapp: '',
  desafio: '',
  consentimento: false,
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_MIN_DIGITS = 10
const PHONE_MAX_DIGITS = 13
const NAME_MIN = 2
const CHALLENGE_MAX = 1000
const ROLE_MAX = 100

export function onlyDigits(value: string): string {
  return value.replace(/\D/g, '')
}

export function validateDiagnosis(form: DiagnosisForm): DiagnosisErrors {
  const errors: DiagnosisErrors = {}
  const phoneDigits = onlyDigits(form.whatsapp).length

  if (form.nome.trim().length < NAME_MIN) errors.nome = 'Informe seu nome.'
  if (!form.empresa.trim()) errors.empresa = 'Informe o nome da empresa.'
  if (!form.cargo.trim()) errors.cargo = 'Informe seu cargo.'
  else if (form.cargo.trim().length > ROLE_MAX) errors.cargo = `Use até ${ROLE_MAX} caracteres.`
  if (!EMAIL_PATTERN.test(form.email.trim())) errors.email = 'Informe um e-mail válido.'
  if (phoneDigits < PHONE_MIN_DIGITS || phoneDigits > PHONE_MAX_DIGITS) {
    errors.whatsapp = 'Informe o WhatsApp com DDD.'
  }
  const challenge = form.desafio.trim()
  if (!challenge) errors.desafio = 'Conte o que está acontecendo na sua empresa.'
  else if (challenge.length > CHALLENGE_MAX) errors.desafio = `Use até ${CHALLENGE_MAX} caracteres.`
  if (!form.consentimento) errors.consentimento = 'Precisamos da sua autorização para responder.'

  return errors
}

const BR_COUNTRY_CODE = '55'
const BR_LOCAL_LENGTHS = [10, 11] // DDD + fixo (8) ou celular (9)

/* Telefone só com dígitos e com o 55 do Brasil: "(11) 90000-0000" vira
   "5511900000000". Quem já digitou com 55 (12 ou 13 dígitos) fica como está. */
export function normalizePhone(value: string): string {
  const digits = onlyDigits(value)
  return BR_LOCAL_LENGTHS.includes(digits.length) ? `${BR_COUNTRY_CODE}${digits}` : digits
}

export function toContactPayload(form: DiagnosisForm) {
  return {
    nome: form.nome.trim(),
    email: form.email.trim(),
    telefone: normalizePhone(form.whatsapp),
    empresa: form.empresa.trim(),
    cargo: form.cargo.trim(),
    desafio: form.desafio.trim(),
    consentimento: form.consentimento,
  }
}

export const DIAGNOSIS_LIMITS = { challengeMax: CHALLENGE_MAX, roleMax: ROLE_MAX } as const
