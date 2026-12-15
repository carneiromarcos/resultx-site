import Icon from './Icon'
import ScreenFrame, { type ScreenImage } from './ScreenFrame'
import { revealIndex } from '../hooks/useReveal'

/* Bloco 7 (continuação) — Feito no ResultX Labs. Copy de 15/12.
   Eletia e XScore são produtos do ResultX Labs, nunca "clientes".
   O domínio público do Eletia continua electia.empregamais.me.
   Textos e legendas: copy de 15/12. O XScore não tem site público, então
   fica sem link.
   Telas, todas com dados de demonstração e sem a barra lateral:
   - Eletia: protótipos do DS (brands/electia/previews/prototypes, 05 e 06/10).
   - XScore: rotas /styleguide/finance do app (fixtures fictícias, next dev
     local sem .env, 08/10). Visão geral só com os indicadores, o gráfico e a lista (sem cabeçalho,
     título nem rodapé, que falavam de crédito); Carteira até a coluna
     "Maior atraso", com o rótulo interno da faixa da tabela coberto pela cor
     da própria faixa. */

interface Product {
  name: string
  kind: string
  text: string
  href?: string
  hrefLabel?: string
  caption: string
  screens?: [ScreenImage, ScreenImage?]
}

const PRODUCTS: Product[] = [
  {
    name: 'Eletia',
    kind: 'Recrutamento',
    text: 'Quantos candidatos aguardam resposta? Com candidaturas e etapas da seleção na mesma visão, o RH identifica pendências e alinha o próximo passo com o gestor da vaga.',
    caption: 'Exemplo de acompanhamento de uma seleção na Eletia, com dados de demonstração.',
    href: 'https://electia.empregamais.me/',
    hrefLabel: 'electia.empregamais.me',
    screens: [
      {
        src: '/images/produtos/electia-dashboard.webp',
        width: 1600,
        height: 933,
        alt: 'Tela inicial do Eletia: indicadores de colaboradores e testes concluídos, gráfico de testes por tipo e o assistente Nexus, com dados de demonstração.',
        address: 'electia · Dashboard',
      },
      {
        src: '/images/produtos/electia-assessments.webp',
        width: 1600,
        height: 1040,
        alt: 'Catálogo de testes do Eletia: DISC, Tipologia Cognitiva, Eneagrama, Big Five, Temperamentos e Motivadores, cada um com botão Aplicar.',
        address: 'electia · Assessments',
      },
    ],
  },
  {
    name: 'XScore',
    kind: 'Crédito e cobrança',
    text: 'Quais clientes precisam de atenção hoje? Com a carteira e os títulos em aberto na mesma visão, o financeiro organiza as próximas cobranças e acompanha os retornos.',
    caption: 'Exemplo de acompanhamento da carteira no XScore, com dados de demonstração.',
    screens: [
      {
        src: '/images/produtos/xscore-visao-geral.webp',
        width: 1600,
        height: 744,
        alt: 'Visão geral do XScore: carteira a receber, total vencido, pontualidade em valor, clientes acima do limite, gráfico da evolução da carteira e lista de quem acompanhar, com dados de demonstração.',
        address: 'xscore · Visão geral',
      },
      {
        src: '/images/produtos/xscore-carteira.webp',
        width: 1600,
        height: 845,
        alt: 'Carteira de clientes do XScore: filtros por situação, busca e tabela com limite, valor em uso, vencido e maior atraso de empresas fictícias.',
        address: 'xscore · Carteira de clientes',
      },
    ],
  },
]

function ProductLink({ product }: { product: Product }) {
  if (!product.href) return null
  return (
    <a className="product-link" href={product.href} target="_blank" rel="noopener">
      {product.hrefLabel}
      <Icon name="external-link" size="sm" />
      <span className="sr-only"> (abre em nova aba)</span>
    </a>
  )
}

export default function Demonstrations() {
  return (
    <section className="band-tint" id="demonstracoes" aria-labelledby="demonstracoes-title">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <p className="eyebrow">ResultX Labs</p>
          <h2 id="demonstracoes-title">Feito no ResultX Labs</h2>
          <p>
            O ResultX Labs é o núcleo de desenvolvimento da ResultX. Os produtos abaixo mostram, em
            uso real, o tipo de solução que construímos e mantemos.
          </p>
        </div>
        <ul className="product-list">
          {PRODUCTS.map((product, index) => {
            const [front, back] = product.screens ?? []
            return (
              <li
                key={product.name}
                className={`card card-lift product-card${front ? ' product-feature' : ''}${index % 2 ? ' product-feature-mirror' : ''}`}
                data-reveal
                style={revealIndex(index)}
              >
                <div className="product-copy">
                  <span className="product-tag">ResultX Labs · {product.kind}</span>
                  <h3 className="product-name">{product.name}</h3>
                  <p className="card-text">{product.text}</p>
                  <p className="product-note">{product.caption}</p>
                  <ProductLink product={product} />
                </div>
                {front && (
                  <div className="screen-stack">
                    {back && <ScreenFrame screen={back} className="screen-back screen-tilt" />}
                    <ScreenFrame screen={front} className="screen-front screen-tilt" />
                  </div>
                )}
              </li>
            )
          })}
        </ul>
        <p className="product-footnote" data-reveal>
          Os produtos do Labs podem ser contratados separadamente. Em projetos de implementação,
          avaliamos também os sistemas que sua empresa já usa e ferramentas de outros fornecedores.
        </p>
      </div>
    </section>
  )
}
