import './App.css'
import { Footer } from './components/Footer'
import TerminalNavbar from './components/Navbat'
import AboutMe from './components/sections/about'
import ContactForm from './components/sections/contact'
import Home from './components/sections/home'
import { ProjectShower } from './components/sections/projectShower'
import { SectionDivider } from './components/Separator'
import TerminalText from './components/TerminalText'
import { useLanguage } from './contexts/LanguageContext'
import glosario from "./data/Glossarias.json"


function App() {
  const { language } = useLanguage();

  return (

    <div className="cyber-grid-bg text-[#a5d6ff]">
      <TerminalNavbar />
      <section className='flex flex-col p-5 gap-8'>
        <div className='flex flex-col gap-2 items-center py-6'>
          <TerminalText size="36">{language === "es" ? glosario.eng.title0 : glosario.esp.title0}!</TerminalText>
          <p className='text-xl text-gray-500'>Josué Daniel Tecce</p>
        </div>

        <section id='home' className='flex flex-col justify-between w-full min-h-[750px]'>
          <Home />
          <SectionDivider />
        </section>

        <section id='about' className='flex flex-col justify-between w-full min-h-[750px]'>
          <AboutMe />
          <SectionDivider />
        </section>

        <section id='projects' className='flex flex-col justify-between w-full min-h-[750px]'>
          <ProjectShower />
          <SectionDivider />
        </section>

        <section id='contact' className='flex flex-col justify-between w-full min-h-[750px]'>
          <ContactForm />
          <SectionDivider />
        </section>

      </section>
      <Footer />
    </div>
  )
}

export default App
