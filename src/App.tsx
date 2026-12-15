import Header from './components/Header'
import Hero from './components/Hero'
import Thesis from './components/Thesis'
import Problems from './components/Problems'
import Method from './components/Method'
import Services from './components/Services'
import Roles from './components/Roles'
import Applications from './components/Applications'
import Demonstrations from './components/Demonstrations'
import About from './components/About'
import Faq from './components/Faq'
import Diagnosis from './components/Diagnosis'
import Footer from './components/Footer'
import './styles/sections.css'
import './styles/motion.css'
import { useReveal } from './hooks/useReveal'

/* Copy aprovada em 15/12 (Notion "Nova página inicial"), em 10 blocos:
   1 Abertura · 2 Tese · 3 Problemas · 4 Como funciona · 5 Acompanhamento ·
   6 Cadeiras · 7 Exemplos + ResultX Labs · 8 Quem somos · 9 Perguntas ·
   10 Contato + formulário */
export default function App() {
  useReveal()
  return (
    <>
      <Header />
      <main id="conteudo">
        <Hero />
        <Thesis />
        <Problems />
        <Method />
        <Services />
        <Roles />
        <Applications />
        <Demonstrations />
        <About />
        <Faq />
        <Diagnosis />
      </main>
      <Footer />
    </>
  )
}
