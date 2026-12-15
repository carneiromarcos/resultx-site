import Icon from './Icon'
import { revealIndex } from '../hooks/useReveal'

/* Bloco 8 — Quem somos. Copy de 15/12. Sem nomes nem biografias de sócios
   no texto institucional. */

const PRINCIPLES = [
  'Conhecimento antes da opinião.',
  'Estratégia antes da tecnologia.',
  'Evidências antes das promessas.',
]

export default function About() {
  return (
    <section className="section" id="sobre" aria-labelledby="sobre-title">
      <div className="wrap about-grid">
        <div className="section-head about-head" data-reveal>
          <p className="eyebrow">Quem somos</p>
          <h2 id="sobre-title">Experiência em gestão e em tecnologia, na mesma mesa</h2>
        </div>
        <div className="about-copy" data-reveal style={revealIndex(1)}>
          <p className="about-lead">
            A ResultX reúne experiência na gestão de operações industriais e de varejo e no
            desenvolvimento de software. Trabalhamos com empresários, gestores e equipes de TI para
            aplicar inteligência artificial às tarefas que eles conhecem de perto.
          </p>
          <p className="about-text">
            Antes de recomendar uma tecnologia, ouvimos quem decide e quem executa. Muitas vezes é
            nessa conversa que aparece a exceção que faz a equipe voltar à planilha todos os dias.
          </p>
          <div>
            <p className="about-label">O que guia nosso trabalho</p>
            <ul className="about-list">
              {PRINCIPLES.map((item) => (
                <li key={item}>
                  <span className="about-check" aria-hidden="true"><Icon name="check" size="sm" /></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
