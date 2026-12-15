import Ambience from './Ambience'
import Icon, { type IconName } from './Icon'
import { CTA_DIAGNOSIS } from '../content/site'
import { revealIndex } from '../hooks/useReveal'

/* Bloco 5 — Acompanhamento contínuo (oferta mensal). Copy de 15/12.
   Toda a oferta pode ser comunicada; não citar cursos gravados nem
   biblioteca de aulas (decisão do Marcos, 15/12). */

const ITEMS: { icon: IconName; title: string; text: string }[] = [
  { icon: 'chart', title: 'Plataforma ResultX', text: 'O plano da empresa, a agenda, os materiais e o catálogo de soluções em um só lugar.' },
  { icon: 'users', title: 'Mentorias em pequenos grupos', text: 'Sua equipe traz uma dificuldade, testa uma solução com orientação e volta com o resultado.' },
  { icon: 'message-circle', title: 'Acompanhamento individual', text: 'Questões que envolvem dados internos são tratadas em reunião reservada.' },
  { icon: 'graduation-cap', title: 'Formação e atualização contínua', text: 'O que mudou na IA e o que isso significa para cada área, aplicado às tarefas da equipe.' },
  { icon: 'workflow', title: 'Catálogo de soluções', text: 'Produtos do ResultX Labs e de parceiros, organizados por problema e por área.' },
  { icon: 'trending-up', title: 'Especialistas por área', text: 'Comercial, atendimento, financeiro, RH, gestão e documentos.' },
  { icon: 'message-square', title: 'Comunidade de empresários e gestores', text: 'Troca entre quem enfrenta decisões parecidas, sem expor dados de nenhuma empresa.' },
  { icon: 'file-check', title: 'Governança das soluções', text: 'Inventário, responsáveis, acessos, dados, custos e manutenção revisados com a TI.' },
]

export default function Services() {
  return (
    <section className="section has-ambience" id="acompanhamento" aria-labelledby="acompanhamento-title">
      <Ambience slot="servicos" />
      <div className="wrap">
        <div className="section-head" data-reveal>
          <p className="eyebrow">Acompanhamento contínuo</p>
          <h2 id="acompanhamento-title">A IA muda todo mês. Sua empresa não precisa correr atrás sozinha.</h2>
          <p>A primeira implementação resolve um problema. O acompanhamento mensal prepara a empresa para os próximos.</p>
        </div>
        <ul className="offer-grid">
          {ITEMS.map((item, index) => (
            <li key={item.title} className="card area-card" data-reveal style={revealIndex(index % 4)}>
              <span className="icon-chip" aria-hidden="true"><Icon name={item.icon} /></span>
              <h3 className="card-title">{item.title}</h3>
              <p className="card-text">{item.text}</p>
            </li>
          ))}
        </ul>
        <div className="section-cta" data-reveal>
          <a className="btn btn-primary btn-lg" href={CTA_DIAGNOSIS.href} data-analytics-event="click_diagnostico" data-analytics-placement="acompanhamento">
            {CTA_DIAGNOSIS.label}
            <Icon name="arrow-right" size="sm" />
          </a>
        </div>
      </div>
    </section>
  )
}
