import { useState, useEffect } from "react"
import TerminalContainer from "../TerminalContainer"
import ProgressBar from "../TerminalProgress"
import TerminalSimpleContainer from "../TerminalSimpleContainer"
import userImg from "../../assets/user.png"
import glosario from "../../data/Glossarias.json"
import { useLanguage } from "../../contexts/LanguageContext"


const Home = () => {
    const { language } = useLanguage();


    const [timestamp, setTimestamp] = useState('');
    const progLangs = [
        { label: "React", progress: 75 },
        { label: "Node.js", progress: 45 },
        { label: "Tailwind", progress: 95 }
    ]

    useEffect(() => {
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const day = String(now.getDate()).padStart(2, '0');
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const seconds = String(now.getSeconds()).padStart(2, '0');

        setTimestamp(`[${year}-${month}-${day} ${hours}:${minutes}:${seconds}]`);
    }, []);

    return (
        <div className='flex gap-6 justify-center'>
            <TerminalSimpleContainer title="system_status.sh">
                <img src={userImg} className='max-w-[275px] min-w-[150px]' />
                <div className="w-full max-w-sm font-mono text-sm space-y-3 max-w-md">
                    <div className="flex justify-between items-center pb-2 border-b border-[#232a2e]/60">
                        <span className="text-[#8b949e]">{language === "es" ? "Location" : "Ubicación"}:</span>
                        <span className="text-[#c9d1d9]">NaN</span>
                    </div>
                    <div className="flex justify-between items-center pt-1">
                        <span className="text-[#8b949e]">{language === "es" ? "Status" : "Estado"}:</span>
                        <div className="flex items-center gap-2">
                            {/* Dot verde con pulso sutil */}
                            <span className="relative flex h-2.5 w-2.5">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#3fb950] opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#3fb950]"></span>
                            </span>
                            <span className="text-[#3fb950]">{language === "es" ? "Connected" : "Conectado"}</span>
                        </div>
                    </div>
                </div>
            </TerminalSimpleContainer>
            <TerminalContainer>
                <p className="text-sm text-[#3fb950] font-bold pointer-events-none">
                    root@portfolio: ~
                </p>
                <div className='flex flex-col gap-2'>
                    <div className='flex gap-2'>
                        <p className='text-gray-500'>[{timestamp}]</p>
                        <p className='text-[#3fb950]'>INFO</p>
                        <p>{language === "es" ? glosario.eng.debug[0] : glosario.esp.debug[0]}</p>
                        <p className='text-[#3fb950]'>{language === "es" ? "SUCCESS" : "ÉXITO"}</p>
                    </div>
                    <div className='flex gap-2'>
                        <p className='text-gray-500'>[{timestamp}]</p>
                        <p className='text-[#3fb950]'>INFO</p>
                        <p>{language === "es" ? glosario.eng.debug[1] : glosario.esp.debug[1]}</p>
                        <p className='text-[#3fb950]'>{language === "es" ? "ACTIVE" : "ACTIVO"}</p>
                    </div>
                    <div className='flex gap-2'>
                        <p className='text-gray-500'>[{timestamp}]</p>
                        <p className='text-blue-300'>DEBUG</p>
                        <p>{language === "es" ? glosario.eng.debug[2] : glosario.esp.debug[2]}</p>
                    </div>
                </div>
                <div className='flex gap-4'>
                    {progLangs.map((names) => (
                        <ProgressBar key={names.label} label={names.label} progress={names.progress} />
                    ))}
                </div>
            </TerminalContainer>
        </div>

    )
}


export default Home;