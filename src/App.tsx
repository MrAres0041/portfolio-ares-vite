import './App.css'
import { Footer } from './components/Footer'
import TerminalNavbar from './components/Navbat'
import AboutMe from './components/sections/about'
import ContactForm from './components/sections/contact'
import Home from './components/sections/home'
import { ProjectShower } from './components/sections/projectShower'
import { SectionDivider } from './components/Separator'
import TerminalText from './components/TerminalText'
function App() {


  return (

    <div className="cyber-grid-bg text-[#a5d6ff]">
      <TerminalNavbar />
      <section className='flex flex-col p-5 gap-8'>
        <div className='flex flex-col gap-2 items-center py-6'>
          <TerminalText size="36">Welcome to my Portfolio!</TerminalText>
          <p className='text-xl text-gray-500'>Josué Daniel Tecce</p>
        </div>

        <div className='flex flex-col justify-between w-full min-h-[750px]'>
          <Home />
          <SectionDivider />
        </div>

        <div className='flex flex-col justify-between w-full min-h-[750px]'>
          <AboutMe />
          <SectionDivider />
        </div>

        <div className='flex flex-col justify-between w-full min-h-[750px]'>
          <ProjectShower />
          <SectionDivider />
        </div>

        <div className='flex flex-col justify-between w-full min-h-[750px]'>
          <ContactForm />
          <SectionDivider />
        </div>

      </section>
      <Footer />
    </div>
  )
}

export default App
