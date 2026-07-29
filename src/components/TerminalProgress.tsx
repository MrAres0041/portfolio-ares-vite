import { useEffect, useState } from 'react';

const ProgressBar = ({ label, progress = 0, className = '' }: any) => {
    const [currentProgress, setCurrentProgress] = useState(0);

    // Animación al cargar para que la barra se llene progresivamente
    useEffect(() => {
        const timer = setTimeout(() => {
            setCurrentProgress(Math.min(100, Math.max(0, progress)));
        }, 150);

        return () => clearTimeout(timer);
    }, [progress]);

    return (
        <div
            className={`
        border border-[#22c55e]/40 
        bg-[#090d16] 
        p-4 
        rounded-sm 
        font-mono 
        min-w-[220px] 
        flex flex-col gap-3
        shadow-[0_0_10px_rgba(34,197,94,0.05)]
        hover:border-[#22c55e]/70
        transition-all duration-300
        ${className}
      `}
        >
            {/* Etiqueta de la habilidad */}
            <span className="text-[#3fb950] text-sm font-medium tracking-wide">
                {label}
            </span>

            {/* Contenedor de la barra de carga */}
            <div className="w-full bg-[#1b2528] h-[3px] rounded-full overflow-hidden relative">
                {/* Relleno verde activo */}
                <div
                    className="bg-[#3fb950] h-full transition-all duration-1000 ease-out shadow-[0_0_8px_#3fb950]"
                    style={{ width: `${currentProgress}%` }}
                />
            </div>
        </div>
    );
};

export default ProgressBar;