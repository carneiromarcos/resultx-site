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
    title: 'Análise gratuita do negócio',
    text: 'Uma reunião de até 60 minutos com um especialista da ResultX. Você conta as principais dificuldades, o que já tentou e quem é afetado. Saímos com uma leitura preliminar da maturidade digital, as oportunidades de aplicação e o próximo passo recomendado. Não inclui especificação técnica nem desenvolvimento.',
  },
  {
    title: 'Diagnóstico empresarial',
    text: 'Etapa paga, contratada separadamente. Ouvimos quem decide e quem executa, analisamos processos e sistemas e comparamos alternativas. Você recebe prioridades, requisitos, tecnologias recomendadas, competências necessárias e um plano de implementação. O plano é seu: pode ser executado pela sua equipe, por outro fornecedor ou por nós.',
  },
  {
    title: 'Implementação, do jeito que sua empresa preferir',
    text: 'Duas formas de seguir:',
    options: [
      {
        name: 'Assistida.',
        text: 'Sua equipe conduz, com orientação, tecnologia e formação da ResultX. Testamos em tarefas reais, analisamos os erros com vocês e combinamos o que será testado até o próximo encontro. A empresa ganha competência própria.',
      },
      {
        name: 'Especializada.',
        text: 'A ResultX assume as entregas técnicas definidas na proposta: desenvolvimento, integração, agentes de IA e dados. Sua equipe participa dos testes e aprende a operar a solução.',
      },
    ],
  },
  {
    title: 'Acompanhamento contínuo',
    text: 'Com a contratação mensal, sua equipe segue evoluindo depois da primeira implementação: mentorias, acompanhamento individual, atualização sobre IA, catálogo de soluções e governança do que já está em uso.',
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
              Comparamos o resultado com a situação de antes. Depois, pedimos a outra pessoa da equipe
              que repita a tarefa e mostre como trataria uma exceção. Assim descobrimos o que ainda
              depende de quem criou a solução.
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
