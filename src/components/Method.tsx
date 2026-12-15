import Ambience from './Ambience'
import Icon from './Icon'
import { CTA_DIAGNOSIS } from '../content/site'
import { revealIndex } from '../hooks/useReveal'

/* Bloco 4 — Como funciona. Copy de 15/12, com os nomes aprovados das etapas:
   análise gratuita, diagnóstico empresarial, implementação assistida ou
   especializada e acompanhamento contínuo. */

interface Step {
  title: string
  text: string
  options?: { name: string; text: string }[]
}

const STEPS: Step[] = [
  {
    title: 'Análise gratuita',
    text: 'Até 60 minutos com um especialista. Você conta onde o trabalho trava e sai com as oportunidades de aplicação e o próximo passo recomendado.',
  },
  {
    title: 'Diagnóstico empresarial',
    text: 'Ouvimos quem decide e quem executa e entregamos prioridades, requisitos e um plano de implementação. O plano é seu: execute com sua equipe, com outro fornecedor ou conosco.',
  },
  {
    title: 'Implementação do seu jeito',
    text: 'Você escolhe quem conduz.',
    options: [
      {
        name: 'Assistida.',
        text: 'Sua equipe conduz, com nossa orientação, tecnologia e formação. A empresa ganha competência própria.',
      },
      {
        name: 'Especializada.',
        text: 'A ResultX assume as entregas técnicas; sua equipe testa e aprende a operar.',
      },
    ],
  },
  {
    title: 'Acompanhamento contínuo',
    text: 'A equipe segue evoluindo mês a mês: mentorias, acompanhamento individual, atualização sobre IA e governança do que já está em uso. Em soluções personalizadas, as mentorias continuam depois da entrega.',
  },
]

export default function Method() {
  return (
    <section className="section has-ambience" id="metodo" aria-labelledby="metodo-title">
      <Ambience slot="metodo" />
      <div className="wrap">
        <div className="section-head" data-reveal>
          <p className="eyebrow">Como funciona</p>
          <h2 id="metodo-title">Da primeira conversa à equipe conduzindo o processo</h2>
        </div>
        <ol className="method-list">
          {STEPS.map((step, index) => (
            <li key={step.title} className="method-step" data-reveal style={revealIndex(index)}>
              <span className="method-num" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <h3>{step.title}</h3>
              <p className="method-text">{step.text}</p>
              {step.options && (
                <ul className="method-options">
                  {step.options.map((option) => (
                    <li key={option.name}>
                      <strong>{option.name}</strong> {option.text}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>
        <div className="method-notes" data-reveal>
          <p>
            <strong>Em qualquer caminho:</strong> cada solução sai com responsável definido, acessos
            organizados, documentação e custos de ferramenta conhecidos.
          </p>
          <div className="method-proof">
            <h3>Como sabemos que funcionou?</h3>
            <p>
              Comparamos com a situação de antes e pedimos a outra pessoa da equipe que repita a
              tarefa. Assim vemos o que ainda depende de quem criou a solução.
            </p>
          </div>
          <a className="btn btn-primary btn-lg" href={CTA_DIAGNOSIS.href} data-analytics-event="click_diagnostico" data-analytics-placement="metodo">
            {CTA_DIAGNOSIS.label}
            <Icon name="arrow-right" size="sm" />
          </a>
        </div>
      </div>
    </section>
  )
}
