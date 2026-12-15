/* Conteúdo compartilhado entre header, gaveta, rodapé e formulário. */

export const NAV_LINKS = [
  { label: 'Problemas', href: '#problemas' },
  { label: 'Como funciona', href: '#metodo' },
  { label: 'Acompanhamento', href: '#acompanhamento' },
  { label: 'Exemplos', href: '#exemplos' },
  { label: 'Quem somos', href: '#sobre' },
  { label: 'Perguntas', href: '#perguntas' },
] as const

export const CONTACT = {
  email: 'contato@resultx.app',
  whatsappHref: 'https://wa.me/5511967947557',
  whatsappLabel: '(11) 96794-7557',
} as const

/* Página estática privacidade.html, servida em /privacidade pelo Cloudflare Pages. */
export const PRIVACY_HREF = '/privacidade'

/* A oferta passou a se chamar "análise gratuita" (copy de 15/12). A âncora
   #diagnostico e o evento click_diagnostico continuam com o nome antigo de
   propósito: mudar quebraria links já publicados e a série histórica do GA4. */
export const CTA_DIAGNOSIS = {
  href: '#diagnostico',
  label: 'Solicitar análise gratuita',
} as const
