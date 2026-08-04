import TerminalSimpleContainer from "../TerminalSimpleContainer"
import photo from "../../assets/photo.png"
import { LiaLinkSolid } from "react-icons/lia"
import TerminalContainer from "../TerminalContainer"
import glosario from "../../data/Glossarias.json"
import { useLanguage } from "../../contexts/LanguageContext"
import TerminalText from "../TerminalText"

const AboutMe = () => {
    const { language } = useLanguage();


    const InfoMe = () => {

        return (
            <div className="flex gap-6">
                <div className="flex flex-col gap-6">
                    <TerminalContainer>
                        <div className="flex flex-col gap-6">
                            <p className="text-xl text-[#3fb950]">{language === "es" ? "Web Developer" : "Desarrollador Web"}</p>
                            <p className="text-md">{language === "es" ? glosario.eng.aboutMe : glosario.esp.aboutMe}</p>
                        </div>
                    </TerminalContainer>
                    <TerminalContainer>
                        <div className="flex flex-col gap-6">
                            <p className="text-xl text-[#3fb950]">{language === "es" ? glosario.eng.dev : glosario.esp.dev}</p>
                            <p className="text-md">{language === "es" ? glosario.eng.profile : glosario.esp.profile}</p>
                        </div>
                    </TerminalContainer>
                </div>
            </div>
        )
    }

    const Deco = () => {
        return (
            <TerminalSimpleContainer title="subject_status.sh">
                <div className='flex flex-col gap-6 items-center'>
                    <img src={photo} className='max-w-[275px] min-w-[150px] border border-[#87beaa] mx-8' />
                    <div className="w-full max-w-sm font-mono text-sm space-y-3 max-w-md">
                        {/* Location */}
                        <div className="flex justify-between items-center pb-2 border-b border-[#232a2e]/60">
                            <span className="text-[#8b949e]">{language === "es" ? "Location" : "Ubicación"}:</span>
                            <span className="text-[#c9d1d9]">Fighiera, Argentina</span>
                        </div>

                        {/* Uptime */}
                        <div className="flex justify-between items-center pb-2 border-b border-[#232a2e]/60">
                            <span className="text-[#8b949e]">{language === "es" ? "Uptime" : "Disponibilidad"}:</span>
                            <span className="text-[#c9d1d9]">99.99%</span>
                        </div>

                        {/* Status */}
                        <div className="flex justify-between items-center pt-1">
                            <span className="text-[#8b949e]">{language === "es" ? "Status" : "Estado"}:</span>
                            <div className="flex items-center gap-2">
                                {/* Dot verde con pulso sutil */}
                                <span className="relative flex h-2.5 w-2.5">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#3fb950] opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#3fb950]"></span>
                                </span>
                                <span className="text-[#3fb950]">{language === "es" ? "Available" : "Disponible"}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </TerminalSimpleContainer>
        )
    }

    const SocialMedia = () => {
        return (
            <TerminalSimpleContainer title='social_media.sh' className="w-full max-w-xs">
                <div className="font-mono text-sm space-y-3">
                    <div className='flex flex-col gap-2'>
                        <button className='flex gap-2 items-center p-3 hover:bg-[#3fb950]/30'>
                            <LiaLinkSolid color='#3fb950' size={24} />
                            <p>github.lnk</p>
                        </button>
                        <button className='flex gap-2 items-center p-3 hover:bg-[#3fb950]/30'>
                            <LiaLinkSolid color='#3fb950' size={24} />
                            <p>linkedin.lnk</p>
                        </button>
                        <button className='flex gap-2 items-center p-3 hover:bg-[#3fb950]/30'>
                            <LiaLinkSolid color='#3fb950' size={24} />
                            <p>resume.pdf</p>
                        </button>

                    </div>

                </div>
            </TerminalSimpleContainer>
        )
    }

    const Title = () => {
        return (
            <div className='flex flex-col gap-2 py-8 w-full justify-center items-center'>
                <TerminalText size="24">{language === "es" ? glosario.eng.nav[3] : glosario.esp.nav[3]}:</TerminalText>
                <p className='text-xl text-gray-500'>{language === "es" ? glosario.eng.title1 : glosario.esp.title1}</p>
            </div>
        )
    }

    return (
        <div className="w-full max-w-6xl mx-auto px-4 py-8 flex flex-col items-center">
            {/* Título centrado arriba */}
            <div className="w-full mb-8 flex justify-center">
                <Title />
            </div>

            {/* Grilla principal de 12 columnas */}
            <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Columna principal (ej. 7 u 8 de 12) */}
                <div className="lg:col-span-7 flex flex-col w-full">
                    <InfoMe />
                </div>

                {/* Columna secundaria (ej. 5 de 12) */}
                <div className="lg:col-span-5 flex flex-col gap-6 w-full">
                    <Deco />
                    <SocialMedia />
                </div>
            </div>
        </div>
    );
}

export default AboutMe