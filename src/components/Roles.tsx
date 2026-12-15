import { revealIndex } from '../hooks/useReveal'

/* Bloco 6 — Uma conversa diferente para cada cadeira. Copy de 15/12. */

const ROLES = [
  { role: 'Proprietário', text: 'Quanto custa continuar operando do mesmo jeito e onde investir primeiro.' },
  { role: 'Diretoria', text: 'Indicadores confiáveis, responsáveis claros e decisões que envolvem várias áreas.' },
  { role: 'Gestor de área', text: 'Menos exceções, menos retrabalho e um sistema que a equipe usa de verdade.' },
  { role: 'TI', text: 'Viabilidade, integração, segurança e quem mantém. A TI valida e decide junto; não recebe uma solução pronta para apagar incêndio depois.' },
]

export default function Roles() {
  return (
    <section className="band-tint" id="cadeiras" aria-labelledby="cadeiras-title">
      <div className="wrap problems-grid">
        <div className="section-head" data-reveal>
          <p className="eyebrow">Para quem decide e para quem executa</p>
          <h2 id="cadeiras-title">Uma conversa diferente para cada cadeira</h2>
        </div>
        <ul className="pain-list">
          {ROLES.map((item, index) => (
            <li key={item.role} className="pain-item role-item" data-reveal style={revealIndex(index)}>
              <strong>{item.role}</strong>
              <span>{item.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
