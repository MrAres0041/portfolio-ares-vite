
const TerminalContainer = ({ children }: any) => {
    return (
        <div className="w-full max-w-4xl h-fit rounded-sm border border-[#323f31] bg-[#121a23] shadow-2xl overflow-hidden font-mono">
            {/* Barra superior de la ventana */}
            <div className="bg-[#222b33] border-b border-[#323f31] px-4 py-2.5 flex items-center relative">

                {/* Botones estilo Mac (Cerrar, Minimizar, Maximizar) */}
                <div className="flex gap-2 z-10">
                    <div className="w-3 h-3 rounded-full bg-[#ef4444]" />
                    <div className="w-3 h-3 rounded-full bg-[#f59e0b]" />
                    <div className="w-3 h-3 rounded-full bg-[#10b981]" />
                </div>

                {/* Título centrado (visitor@portfolio: ~) */}
                <div className="absolute inset-0 flex items-center justify-center text-sm text-slate-400 font-medium pointer-events-none">
                    visitor@portfolio: ~
                </div>
            </div>

            {/* Cuerpo de la terminal (Donde va a renderizarse tu contenido) */}
            <div className="p-6 text-slate-100 min-h-[250px] flex flex-col gap-10">
                {children}
            </div>
        </div>
    );
};



export default TerminalContainer;