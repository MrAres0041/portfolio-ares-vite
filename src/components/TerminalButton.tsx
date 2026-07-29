
const TerminalButton = ({ children, onClick, className = '', ...props }: any) => {
    return (
        <button
            onClick={onClick}
            className={`
        px-4 py-2 
        border border-[#22c55e] 
        bg-[#0f172a]/40 
        text-[#22c55e] 
        font-mono text-sm tracking-wider
        transition-all duration-200 ease-in-out
        hover:bg-[#22c55e]/10 
        hover:shadow-[0_0_12px_rgba(34,197,94,0.2)]
        active:scale-[0.98] 
        focus:outline-none focus:ring-1 focus:ring-[#22c55e]/50
        ${className}
      `}
            {...props}
        >
            <div className="flex items-center justify-center gap-2">
                {children}
            </div>
        </button>
    );
};

export default TerminalButton;