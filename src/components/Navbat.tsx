import { useState } from 'react';
import TerminalButton from './TerminalButton';
import { MdLanguage } from 'react-icons/md';
import { useLanguage } from '../contexts/LanguageContext';
import glosario from "../data/Glossarias.json"


const TerminalNavbar = () => {
    const [activePath, setActivePath] = useState(glosario.paths[0]);
    const { language, toggleLanguage } = useLanguage();

    // Mapeo simple entre las rutas y los IDs del HTML
    const pathToIdMap: Record<string, string> = {
        "~/home": "home",
        "~/projects": "projects",
        "~/contact": "contact",
        "~/about": "about",
    };

    const handleNavigation = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
        e.preventDefault(); // Evita que la URL cambie a '#' y recargue el scroll instantáneo
        setActivePath(path);

        const targetId = pathToIdMap[path];
        if (targetId) {
            const element = document.getElementById(targetId);
            element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };


    return (
        <div className="bg-[#0e1117] text-[#a5d6ff] font-mono border-b border-[#30363d] shadow-sm">
            <div className="max-w-[1920px] mx-auto px-6 py-3 flex items-center justify-between relative">
                {/* Lado izquierdo: Prompt y ubicación de la pestaña */}
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1.5 p-1.5 rounded bg-[#161b22]">
                        <div className="w-1.5 h-1.5 bg-[#424c58] rounded-full"></div>
                        <span className="text-xs text-[#a5d6ff] opacity-80">{activePath}</span>
                    </div>
                    <div className="text-xl font-medium tracking-tight">
                        <span className="text-[#3fb950]">josuetecce@portfolio:</span>
                        <span className="text-[#a5d6ff]">~</span>
                    </div>
                </div>

                {/* Centro: Enlaces de navegación */}
                <nav className="absolute left-1/2 -translate-x-1/2 flex items-center gap-7">

                    {/*Home*/}
                    <a
                        onClick={(e) => handleNavigation(e, glosario.paths[0])}
                        href="#home"
                        className={`text-[15px] transition-colors duration-200 relative group flex items-center ${activePath === glosario.paths[0]
                            ? 'text-[#3fb950]'
                            : 'text-[#a5d6ff] hover:text-[#58a6ff]'
                            }`}
                    >
                        <span>{language === "es" ? glosario.eng.nav[0] : glosario.esp.nav[0]}</span>
                        {/* Línea inferior para el enlace activo */}
                        {activePath === glosario.paths[0] && (
                            <div className="absolute left-0 bottom-[-5px] w-full h-[2.5px] bg-[#3fb950]" />
                        )}
                    </a>

                    {/*About*/}
                    <a
                        onClick={(e) => handleNavigation(e, glosario.paths[3])}
                        href="#about"
                        className={`text-[15px] transition-colors duration-200 relative group flex items-center ${activePath === glosario.paths[3]
                            ? 'text-[#3fb950]'
                            : 'text-[#a5d6ff] hover:text-[#58a6ff]'
                            }`}
                    >
                        <span>{language === "es" ? glosario.eng.nav[3] : glosario.esp.nav[3]}</span>
                        {/* Línea inferior para el enlace activo */}
                        {activePath === glosario.paths[3] && (
                            <div className="absolute left-0 bottom-[-5px] w-full h-[2.5px] bg-[#3fb950]" />
                        )}
                    </a>

                    {/*Projects*/}
                    <a
                        onClick={(e) => handleNavigation(e, glosario.paths[1])}
                        href="#projects"
                        className={`text-[15px] transition-colors duration-200 relative group flex items-center ${activePath === glosario.paths[1]
                            ? 'text-[#3fb950]'
                            : 'text-[#a5d6ff] hover:text-[#58a6ff]'
                            }`}
                    >
                        <span>{language === "es" ? glosario.eng.nav[1] : glosario.esp.nav[1]}</span>
                        {/* Línea inferior para el enlace activo */}
                        {activePath === glosario.paths[1] && (
                            <div className="absolute left-0 bottom-[-5px] w-full h-[2.5px] bg-[#3fb950]" />
                        )}
                    </a>

                    {/*Contact*/}
                    <a
                        onClick={(e) => handleNavigation(e, glosario.paths[2])}
                        href="#contact"
                        className={`text-[15px] transition-colors duration-200 relative group flex items-center ${activePath === glosario.paths[2]
                            ? 'text-[#3fb950]'
                            : 'text-[#a5d6ff] hover:text-[#58a6ff]'
                            }`}
                    >
                        <span>{language === "es" ? glosario.eng.nav[2] : glosario.esp.nav[2]}</span>
                        {/* Línea inferior para el enlace activo */}
                        {activePath === glosario.paths[2] && (
                            <div className="absolute left-0 bottom-[-5px] w-full h-[2.5px] bg-[#3fb950]" />
                        )}
                    </a>



                </nav>

                {/* Lado derecho: Iconos de utilidad */}
                <div className="flex items-center gap-5">
                    <div className="flex items-center gap-3 text-[#3fb950]">
                        {/* Icono de terminal (SVG simple) */}
                        <TerminalButton onClick={toggleLanguage}>
                            <MdLanguage />
                            <p>{language === 'es' ? "EN" : "ES"}</p>
                        </TerminalButton>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TerminalNavbar;