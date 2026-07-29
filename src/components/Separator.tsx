import React from 'react';

interface SectionDividerProps {
    label?: string;
    status?: string;
}

export const SectionDivider: React.FC<SectionDividerProps> = ({
    label = "SYSTEM_SECTION // PORTFOLIO_MODULE",
    status = "READY",
}) => {
    return (
        <div className="w-full max-w-6xl mx-auto my-12 px-4">
            <div className="w-full bg-[#0b1015] border border-slate-800 rounded-md p-4 font-mono text-xs text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl select-none">

                {/* Lado izquierdo: Indicador de estado y tag */}
                <div className="flex items-center gap-3">
                    <span className="relative flex h-2.5 w-2.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#3fb950] opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#3fb950]"></span>
                    </span>
                    <span className="text-[#3fb950] font-semibold tracking-wider">
                        [{status}]
                    </span>
                    <span className="text-slate-500">|</span>
                    <span className="tracking-widest uppercase text-slate-300">
                        {label}
                    </span>
                </div>

                {/* Lado derecho: Información retro/técnica */}
                <div className="flex items-center gap-4 text-slate-500 text-[11px]">
                    <span>LATENCY: 12ms</span>
                    <span className="hidden md:inline">//</span>
                    <span className="hidden md:inline">LOC: LATAM_ARG</span>
                    <span>//</span>
                    <span className="text-[#3fb950]/80">SYS_OK</span>
                </div>

            </div>
        </div>
    );
};