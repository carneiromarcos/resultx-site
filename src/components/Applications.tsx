import Icon, { type IconName } from './Icon'
import { revealIndex } from '../hooks/useReveal'

/* Bloco 7 — Exemplos de aplicação. Copy de 15/12: cada exemplo mostra o que
   a IA sugere, quem decide e como a equipe verifica. */

const EXAMPLES: { icon: IconName; area: string; text: string }[] = [
  {
    icon: 'message-square',
    area: 'Vendas e atendimento',
    text: '"Te mando o orçamento na sexta." A IA localiza esse compromisso na conversa e sugere uma tarefa no CRM. O vendedor confirma a data. O gestor acompanha quantos retornos atrasaram. E se o cliente disser "talvez na sexta"? É com exemplos assim que a equipe aprende a separar possibilidade de compromisso.',
  },
  {
    icon: 'wallet',
    area: 'Financeiro',
    text: 'Fechar o relatório de sexta exige juntar dados de três sistemas. A IA reúne os números e marca o que não bate. O analista decide o que corrigir antes de o relatório seguir para a diretoria.',
  },
]

export default function Applications() {
  return (
    <section className="section" id="exemplos" aria-labelledby="exemplos-title">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <p className="eyebrow">Exemplos de aplicação</p>
          <h2 id="exemplos-title">Veja o que pode mudar no dia a dia</h2>
        </div>
        <ul className="service-grid">
          {EXAMPLES.map((item, index) => (
            <li key={item.area} className="card card-lift area-card" data-reveal style={revealIndex(index)}>
              <span className="icon-chip" aria-hidden="true"><Icon name={item.icon} /></span>
              <h3 className="card-title">{item.area}</h3>
              <p className="card-text">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
