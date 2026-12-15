import Icon from './Icon'
import { revealIndex } from '../hooks/useReveal'

/* Bloco 9 — Perguntas frequentes. Copy de 15/12: sem preço, prazo ou
   número que a copy não traga. */

const QUESTIONS = [
  {
    q: 'O que é gratuito?',
    a: 'A análise gratuita, uma reunião de até 60 minutos para entender seu desafio e indicar o próximo passo. O diagnóstico empresarial é pago, e você recebe a proposta antes de decidir.',
  },
  {
    q: 'Podemos contratar só o diagnóstico?',
    a: 'Sim. O plano detalha como executar as soluções escolhidas e quais competências serão necessárias. Você decide quem implementa.',
  },
  {
    q: 'Preferimos não ter ninguém técnico envolvido. Dá certo?',
    a: 'Sim. Na implementação especializada, a ResultX assume as entregas técnicas. Mesmo assim, alguém da sua equipe aprende a operar a solução e a identificar quando algo sai do esperado.',
  },
  {
    q: 'Como funciona o acompanhamento mensal?',
    a: 'É a continuidade depois da implementação. Inclui a plataforma, mentorias em pequenos grupos, acompanhamento individual, atualização sobre IA, catálogo de soluções, especialistas por área, comunidade e governança das soluções. As condições constam da proposta.',
  },
  {
    q: 'O que a minha equipe leva para a mentoria em grupo fica exposto?',
    a: 'Não. Nas mentorias, a equipe traz a dificuldade sem dados internos. O que envolve informação sensível vai para o acompanhamento individual.',
  },
  {
    q: 'Já temos ERP e CRM. Vamos precisar trocar?',
    a: 'Primeiro avaliamos o que as ferramentas atuais já permitem. Se uma troca fizer sentido, mostramos as alternativas e o que cada uma exige da empresa.',
  },
  {
    q: 'Como a ResultX trabalha com a nossa TI?',
    a: 'A TI participa da escolha das soluções, avalia as integrações e define as regras de acesso e manutenção. Os gestores das áreas definem conosco as mudanças de rotina e participam dos testes.',
  },
  {
    q: 'Como vocês tratam os dados e a segurança da empresa?',
    a: 'Usamos só os dados necessários para cada etapa, com acesso combinado com a TI. Antes de qualquer teste com dados reais, definimos quais ferramentas podem recebê-los, quem tem acesso e onde ficam armazenados. O tratamento segue a LGPD, e o compromisso de confidencialidade consta da proposta e do contrato.',
  },
  {
    q: 'Quanto tempo leva a implementação?',
    a: 'Depende das prioridades, das integrações e da disponibilidade das equipes. O diagnóstico traz uma estimativa, e as entregas e datas são confirmadas antes de começar.',
  },
  {
    q: 'E se ninguém na empresa souber manter a solução?',
    a: 'Identificamos quem pode assumir a rotina e o que precisa aprender. Documentamos, praticamos com a equipe e combinamos quando chamar a TI ou um especialista.',
  },
  {
    q: 'O que fica com a empresa?',
    a: 'O diagnóstico e o plano são seus. Na implementação, a proposta especifica documentação, acessos, custos das ferramentas e o que continua disponível ao fim do projeto.',
  },
]

export default function Faq() {
  return (
    <section className="section" id="perguntas" aria-labelledby="perguntas-title">
      <div className="wrap faq-grid">
        <div className="section-head" data-reveal>
          <p className="eyebrow">Perguntas frequentes</p>
          <h2 id="perguntas-title">Antes de começar</h2>
        </div>
        <div className="faq-list" data-reveal style={revealIndex(1)}>
          {QUESTIONS.map((item) => (
            <details key={item.q} className="faq-item">
              <summary>
                {item.q}
                <span className="faq-toggle" aria-hidden="true"><Icon name="plus" size="sm" /></span>
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
