import Icon, { type IconName } from './Icon'
import Ambience from './Ambience'
import { CTA_DIAGNOSIS } from '../content/site'
import { revealIndex } from '../hooks/useReveal'

/* Bloco 1 — Abertura. Copy de 15/12. A lista lateral resume as quatro
   etapas de "Como funciona", com os nomes aprovados. */

const FLOW: { icon: IconName; title: string; text: string }[] = [
  { icon: 'message-square', title: 'Análise gratuita', text: 'Até 60 minutos com um especialista.' },
  { icon: 'file-check', title: 'Diagnóstico empresarial', text: 'Prioridades e plano de implementação.' },
  { icon: 'bot', title: 'Implementação', text: 'Assistida ou especializada.' },
  { icon: 'graduation-cap', title: 'Acompanhamento contínuo', text: 'A equipe segue evoluindo com a IA.' },
]

export default function Hero() {
  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <Ambience slot="hero" priority />
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Implementação de inteligência artificial para empresas</p>
          <h1 id="hero-title">Implementamos IA na sua empresa. E deixamos sua equipe pronta para o próximo problema.</h1>
          <p className="hero-lead">
            O pedido já está no sistema, mas alguém ainda digita tudo de novo na planilha. A IA pode
            fazer esse trabalho e apontar as divergências; sua equipe decide o que corrigir e aprende a
            conferir. Sua empresa escolhe como seguir: conduzir com a nossa orientação ou deixar a
            implementação com a ResultX. Depois, continuamos juntos enquanto a IA evolui.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary btn-lg btn-sheen" href={CTA_DIAGNOSIS.href} data-analytics-event="click_diagnostico" data-analytics-placement="hero">
              {CTA_DIAGNOSIS.label}
              <Icon name="arrow-right" size="sm" />
            </a>
            <a className="btn btn-secondary btn-lg" href="#metodo">
              Ver como funciona
            </a>
          </div>
          <p className="hero-note">
            Conte onde o trabalho trava. Na análise gratuita, avaliamos com você por onde começar.
          </p>
        </div>

        <ol className="hero-flow" aria-label="Como a ResultX trabalha">
          {FLOW.map((step, index) => (
            <li key={step.title} className="hero-flow-step" data-reveal style={revealIndex(index + 1)}>
              <span className="icon-chip" aria-hidden="true"><Icon name={step.icon} /></span>
              <span>
                <strong>{step.title}</strong>
                <span>{step.text}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
