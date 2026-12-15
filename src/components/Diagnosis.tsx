import Ambience from './Ambience'
import DiagnosisForm from './DiagnosisForm'
import Icon from './Icon'
import { CONTACT } from '../content/site'

/* Bloco 10 — Contato e formulário da análise gratuita. Copy de 15/12.
   A âncora continua #diagnostico (links e eventos já publicados). Sem prazo
   de resposta: nenhuma promessa de tempo foi aprovada. */

export default function Diagnosis() {
  return (
    <section className="section diagnosis" id="diagnostico" aria-labelledby="diagnostico-title">
      <Ambience slot="diagnostico" />
      <div className="wrap diagnosis-grid">
        <div className="diagnosis-copy" data-reveal>
          <p className="eyebrow">Análise gratuita</p>
          <h2 id="diagnostico-title">Qual tarefa você quer resolver primeiro?</h2>
          <p>
            Conte um exemplo recente: um relatório que leva horas, uma venda parada à espera de
            aprovação ou um sistema que ninguém conseguiu colocar em uso.
          </p>
          <ul className="diagnosis-contacts" aria-label="Outros canais">
            <li>
              <a href={CONTACT.whatsappHref} data-analytics-event="click_whatsapp" data-analytics-placement="diagnostico" target="_blank" rel="noopener">
                <Icon name="message-circle" size="sm" />
                WhatsApp {CONTACT.whatsappLabel}
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT.email}`} data-analytics-event="click_email" data-analytics-placement="diagnostico">
                <Icon name="mail" size="sm" />
                {CONTACT.email}
              </a>
            </li>
          </ul>
        </div>
        <DiagnosisForm />
      </div>
    </section>
  )
}
