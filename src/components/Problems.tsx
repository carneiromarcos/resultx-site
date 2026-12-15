import Icon, { type IconName } from './Icon'
import { revealIndex } from '../hooks/useReveal'

/* Bloco 3 — Problemas que resolvemos. Copy de 15/12. */

const PROBLEMS: { icon: IconName; title: string; text: string }[] = [
  {
    icon: 'sheet',
    title: 'O sistema entrou. A planilha ficou.',
    text: 'O pedido já está no sistema, mas alguém digita de novo para o financeiro. Seguimos o caminho do pedido e mostramos onde ajustar o processo ou integrar as ferramentas.',
  },
  {
    icon: 'bot',
    title: 'A empresa paga pela IA. A rotina continua igual.',
    text: 'Alguns colaboradores criam automações por conta própria. Outros ainda gastam horas conferindo documentos. Escolhemos uma tarefa da equipe, testamos a IA nela e ensinamos as pessoas a conferir o que a IA entrega.',
  },
  {
    icon: 'users',
    title: 'Uma pessoa saiu de férias. A automação parou.',
    text: 'Se só quem criou a solução sabe consertar, a operação fica vulnerável. Com a TI, organizamos acessos, documentamos o funcionamento e preparamos outra pessoa para assumir.',
  },
  {
    icon: 'file-check',
    title: 'Chegaram três propostas de software. Qual resolve o seu problema?',
    text: 'Transformamos situações reais da sua operação em testes para os fornecedores. Você compara o que cada sistema atende, o que exige adaptação e quanto trabalho a implantação vai dar.',
  },
]

export default function Problems() {
  return (
    <section className="section" id="problemas" aria-labelledby="problemas-title">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <p className="eyebrow">Problemas que resolvemos</p>
          <h2 id="problemas-title">O que ainda depende de uma planilha ou de uma única pessoa?</h2>
        </div>
        <ul className="service-grid">
          {PROBLEMS.map((item, index) => (
            <li key={item.title} className="card card-lift area-card" data-reveal style={revealIndex(index)}>
              <span className="icon-chip" aria-hidden="true"><Icon name={item.icon} /></span>
              <h3 className="card-title">{item.title}</h3>
              <p className="card-text">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
