import { useState } from 'react';
import TerminalButton from './TerminalButton';
import { MdLanguage } from 'react-icons/md';
import { useLanguage } from '../contexts/LanguageContext';

const TerminalNavbar = () => {
    const [activePath, setActivePath] = useState('~/home');
    const { language, toggleLanguage } = useLanguage();


    const navLinks = [
        { label: '~/home', path: '~/home' },
        { label: '~/projects', path: '~/projects' },
        { label: '~/contact', path: '~/contact' },
        { label: '~/about', path: '~/about' },
    ];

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
                    {navLinks.map((link) => (
                        <a
                            key={link.path}
                            href="#"
                            onClick={() => setActivePath(link.path)}
                            className={`text-[15px] transition-colors duration-200 relative group flex items-center ${activePath === link.path
                                ? 'text-[#3fb950]'
                                : 'text-[#a5d6ff] hover:text-[#58a6ff]'
                                }`}
                        >
                            <span>{link.label}</span>
                            {/* Línea inferior para el enlace activo */}
                            {activePath === link.path && (
                                <div className="absolute left-0 bottom-[-5px] w-full h-[2.5px] bg-[#3fb950]" />
                            )}
                        </a>
                    ))}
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