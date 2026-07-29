interface TerminalSimpleContainerProps {
    children: React.ReactNode;
    title?: string;
    className?: string;
}

const TerminalSimpleContainer = ({
    children,
    title = "",
    className = "",
}: TerminalSimpleContainerProps) => {
    return (
        /* 1. Usamos 'w-fit' para que el ancho se ajuste exactamente al contenido (con max-w por seguridad) */
        <div className={`w-fit max-w-full rounded-sm border border-[#323f31] bg-[#121a23] shadow-2xl overflow-hidden font-mono ${className}`}>

            {/* Barra superior de la ventana */}
            {/* 2. Añadimos 'h-[37px]' o un py acorde al otro container para igualar la altura de la barra */}
            <div className="bg-[#222b33] border-b border-[#323f31] px-4 py-2 flex items-center relative min-h-[37px]">
                {/* Título alineado verticalmente con items-center */}
                <div className="flex items-center text-sm text-slate-400 font-medium select-none">
                    {title}
                </div>
            </div>

            {/* Cuerpo de la terminal */}
            <div className="p-6 text-slate-100 flex flex-col gap-6">
                {children}
            </div>
        </div>
    );
};

export default TerminalSimpleContainer;